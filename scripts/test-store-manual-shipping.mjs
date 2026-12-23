// 内存 PGlite + 合成门店；执行原 0087 八参数函数，不连接线上、不应用迁移。
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, beforeEach, test } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
const db = new PGlite();
const U='11111111-1111-4111-8111-111111111111', V='11111111-1111-4111-8111-111111111112';
const L='22222222-2222-4222-8222-222222222222', M='22222222-2222-4222-8222-222222222223';
const F='33333333-3333-4333-8333-333333333333', G='33333333-3333-4333-8333-333333333334';
const I='44444444-4444-4444-8444-444444444444', J='44444444-4444-4444-8444-444444444445';
before(async () => {
  await db.exec(`
    CREATE TABLE user_roles(user_id uuid, role text);
    CREATE TABLE user_location_perms(user_id uuid,location_id uuid);
    CREATE TABLE commerce_orders(id uuid PRIMARY KEY,fulfillment_method text,order_status text,payment_status text, test_settlement_block text);
    CREATE TABLE fulfillments(id uuid PRIMARY KEY,order_id uuid,location_id uuid,status text,handed_over_at timestamptz);
    CREATE TABLE fulfillment_items(id uuid PRIMARY KEY,fulfillment_id uuid,expected_qty int,picked_qty int,picked_at timestamptz);
    CREATE TABLE fulfillment_shortages(id uuid PRIMARY KEY,fulfillment_id uuid,fulfillment_item_id uuid,status text,quantity int,test_cleared boolean);
    CREATE TABLE shipments(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),fulfillment_id uuid UNIQUE,provider text,carrier_label text,status text,tracking_no text,idempotency_key text UNIQUE,request_fingerprint text,booked_at timestamptz);
    -- 隔离夹具明确模拟已由既有证据helper确认的清算结果；不冒称完整退款工作器验收。
    CREATE FUNCTION commerce_order_settlement_block(uuid) RETURNS text LANGUAGE sql AS $$ SELECT test_settlement_block FROM commerce_orders WHERE id=$1 $$;
    CREATE FUNCTION commerce_item_cleared_shortage_qty(uuid) RETURNS int LANGUAGE sql AS $$ SELECT coalesce(sum(quantity),0)::int FROM fulfillment_shortages WHERE fulfillment_item_id=$1 AND test_cleared $$;
    INSERT INTO user_roles VALUES ('${U}','store_staff'),('${V}','store_staff');
    INSERT INTO user_location_perms VALUES ('${U}','${L}'),('${V}','${M}');
  `);
  const sql = readFileSync(new URL('../drizzle/migrations/0087_flash_cod_delivery.sql', import.meta.url),'utf8');
  const start = sql.indexOf('CREATE OR REPLACE FUNCTION public.commerce_manual_ship_fulfillment(');
  const end = sql.indexOf('END $$;', start) + 'END $$;'.length;
  assert.ok(start > 0 && end > start);
  await db.exec(sql.slice(start,end));
});
beforeEach(async () => {
  await db.exec(`DELETE FROM shipments; DELETE FROM fulfillment_shortages; DELETE FROM fulfillment_items; DELETE FROM fulfillments; DELETE FROM commerce_orders;
    INSERT INTO commerce_orders VALUES ('${F}','shipping','paid','paid',null);
    INSERT INTO fulfillments VALUES ('${F}','${F}','${L}','packed',null),('${G}','${F}','${M}','packed',null);
    INSERT INTO fulfillment_items VALUES ('${I}','${F}',2,2,null),('${J}','${G}',1,1,null);`);
});
after(() => db.close());
async function ship({actor=U, location=L, fulfillment=F, tracking='ZT1234', op='offline-op-1', lines=[{fulfillment_item_id:I,quantity:2}]}={}) {
  return (await db.query('SELECT commerce_manual_ship_fulfillment($1,$2,$3,$4,$5,$6,$7,$8) r', [actor,location,fulfillment,'manual',tracking,JSON.stringify(lines),op,'中通快递'])).rows[0].r;
}
async function count() { return Number((await db.query('SELECT count(*) n FROM shipments')).rows[0].n); }
test('本店整单拣齐后登记，已拣量不重复累加，其他店子单不动', async () => {
  const r=await ship(); assert.equal(r.ok,true); assert.equal(r.result,'shipped'); assert.equal(r.fulfillment_id,F); assert.equal(r.tracking_no,'ZT1234');
  assert.equal((await db.query('SELECT picked_qty FROM fulfillment_items WHERE id=$1',[I])).rows[0].picked_qty,2);
  assert.equal((await db.query('SELECT status FROM fulfillments WHERE id=$1',[G])).rows[0].status,'packed'); assert.equal(await count(),1);
});
test('同编号同内容重放仅一条运单', async () => { await ship(); const r=await ship(); assert.equal(r.replayed,true); assert.equal(await count(),1); });
test('同编号不同单号冲突，原运单不变', async () => { await ship(); const r=await ship({tracking:'ZT9999'}); assert.equal(r.result,'idempotency_conflict'); assert.equal(await count(),1); });
test('已登记后新编号不能重复建单', async () => { await ship(); assert.equal((await ship({op:'offline-op-2'})).result,'already_shipped'); assert.equal(await count(),1); });
test('其他门店员工不能发本店子单', async () => { assert.equal((await ship({actor:V})).result,'forbidden'); assert.equal(await count(),0); });
test('绑定外店不能发本店子单（即使员工有本店权限）', async () => { assert.equal((await ship({location:M})).result,'location_forbidden'); assert.equal(await count(),0); });
test('缺货待确认不写运单', async () => {
  await db.exec(`INSERT INTO fulfillment_shortages VALUES ('${J}','${F}','${I}','pending_customer',1,false)`);
  assert.equal((await ship()).result,'shortage_blocked'); assert.equal(await count(),0);
});
test('退款未清算阻断、不写运单', async () => { await db.exec(`UPDATE commerce_orders SET test_settlement_block='refund_blocked'`); assert.equal((await ship()).result,'refund_blocked'); assert.equal(await count(),0); });
test('已清算缺货按剩余整单登记', async () => {
  await db.exec(`INSERT INTO fulfillment_shortages VALUES ('${J}','${F}','${I}','customer_accepted',1,true); UPDATE fulfillment_items SET picked_qty=1 WHERE id='${I}'`);
  assert.equal((await ship({lines:[{fulfillment_item_id:I,quantity:1}]})).ok,true);
});
test('少量/他店行失败且无部分写入', async () => {
  assert.equal((await ship({lines:[{fulfillment_item_id:I,quantity:1}]})).result,'lines_incomplete');
  assert.equal((await ship({lines:[{fulfillment_item_id:J,quantity:1}]})).result,'invalid_lines'); assert.equal(await count(),0);
});
test('自提和闪送不能走普通快递', async () => {
  await db.exec(`UPDATE commerce_orders SET fulfillment_method='pickup'`); assert.equal((await ship()).result,'pickup_order');
  await db.exec(`UPDATE commerce_orders SET fulfillment_method='flash'`); assert.equal((await ship()).result,'flash_order'); assert.equal(await count(),0);
});
test('同编号同内容已成功后退款变化仍安全重放', async () => {
  await ship(); await db.exec(`UPDATE commerce_orders SET test_settlement_block='refund_blocked'`);
  assert.equal((await ship()).replayed,true); assert.equal(await count(),1);
});