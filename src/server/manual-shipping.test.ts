import assert from "node:assert/strict";
import { test } from "node:test";
import { computePickGuard, type PickGuardInput } from "./handheld-fulfillment-access.server";
import { manualShippingBlock, registerManualShipping, type ManualShippingFacts } from "./manual-shipping.server";
import { ManualShipBody } from "./handheld-fulfillment-actions";
import { manualShipLineQuantity, shippedLineQuantity } from "../lib/fulfillment-shipping-view";

const U = "11111111-1111-4111-8111-111111111111";
const L = "22222222-2222-4222-8222-222222222222";
const F = "33333333-3333-4333-8333-333333333333";
const I = "44444444-4444-4444-8444-444444444444";
const input = { actorUserId: U, locationId: L, fulfillmentId: F, provider: "manual", carrierLabel: "中通快递", trackingNo: "ZT1234", idempotencyKey: "offline-op-1", lines: [{ fulfillmentItemId: I, quantity: 2 }] };
const base: ManualShippingFacts = {
  context: { id: F, location_id: L, status: "packed", order_id: F, order_status: "paid", payment_status: "paid" },
  authorized: true, method: "shipping", courierProvider: "manual", shipment: null,
  guard: computePickGuard({ fulfillmentStatus: "picked", orderCancelled: false, items: [{ id: I, expected_qty: 2, picked_qty: 2 }], shortages: [], clearedShortageIds: [], settlementBlock: null }),
};
function fake() {
  const calls: Array<{ fn: string; args: Record<string, unknown> }> = [];
  const rpc = async (fn: string, args: Record<string, unknown>) => {
    calls.push({ fn, args });
    return { data: { ok: true, result: "shipped", fulfillment_id: F, tracking_no: "ZT1234", shipment_id: I, provider: "manual" }, error: null };
  };
  return { calls, rpc };
}
test("本店已拣齐已打包：仅调用八参数RPC，成功字段平铺，已拣量不当作已发量扣除", async () => {
  const f = fake();
  assert.equal(manualShippingBlock(base, L), null);
  const r = await registerManualShipping(f.rpc, input, base);
  assert.equal(r.status, 200);
  assert.equal(r.body.ok, true); assert.equal(r.body.result, "shipped");
  assert.equal(r.body.fulfillment_id, F); assert.equal(r.body.tracking_no, "ZT1234");
  assert.equal(f.calls[0]!.fn, "commerce_manual_ship_fulfillment");
  assert.equal(Object.keys(f.calls[0]!.args).length, 8);
  assert.deepEqual(f.calls[0]!.args.p_lines, [{ fulfillment_item_id: I, quantity: 2 }]);
});
test("express 使用相同判定", () => assert.equal(manualShippingBlock({ ...base, method: "express" }, L), null));
test("PC已拣齐仍提交整单应发量，只有真实发运显示已发", () => {
  assert.equal(manualShipLineQuantity(2, 0), 2);
  assert.equal(manualShipLineQuantity(3, 1), 2);
  assert.equal(manualShipLineQuantity(1, 2), 0);
  assert.equal(shippedLineQuantity("packed", null, 2), 0);
  assert.equal(shippedLineQuantity("picked", "ZT1234", 2), 0);
  assert.equal(shippedLineQuantity("handed_over", null, 2), 0);
  assert.equal(shippedLineQuantity("handed_over", "ZT1234", 2), 2);
});
for (const [name, facts, result] of [
  ["无员工权限", { ...base, authorized: false }, "forbidden"],
  ["设备绑定外店（总部也不可绕过）", { ...base, context: { ...base.context, location_id: U } }, "location_forbidden"],
  ["自提", { ...base, method: "pickup" }, "pickup_order"],
  ["闪送", { ...base, method: "flash" }, "flash_order"],
  ["未知履约方式", { ...base, method: null }, "unsupported_method"],
  ["顺丰自动叫件", { ...base, courierProvider: "sf" }, "automatic_courier"],
  ["已有预约或排队", { ...base, shipment: { provider: "sf", idempotency_key: input.idempotencyKey, pickup_window: {}, provider_order_no: "synthetic-booking" } }, "already_shipped"],
  ["证据读取失败", { ...base, guard: null }, "service_unavailable"],
] as const) {
  test(`${name}：不调用写RPC`, async () => {
    const f = fake(); const r = await registerManualShipping(f.rpc, input, facts);
    assert.equal(r.body.ok, false); assert.equal(r.body.result, result); assert.equal(f.calls.length, 0);
  });
}
const blockedPickCases: Array<[string, Partial<PickGuardInput>]> = [
  ["尚未拣齐", { items: [{ id: I, expected_qty: 2, picked_qty: 1 }] }],
  ["顾客待确认缺货", { shortages: [{ id: U, fulfillment_item_id: I, quantity: 1, status: "pending_customer", refund_state: null }] }],
  ["退款未清算", { settlementBlock: "refund_blocked" }],
  ["售后", { settlementBlock: "after_sale_blocked" }],
];
for (const [name, extra] of blockedPickCases) {
  test(`${name}失败关闭`, async () => {
    const guard = computePickGuard({ fulfillmentStatus: "picked", orderCancelled: false, items: [{ id: I, expected_qty: 2, picked_qty: 2 }], shortages: [], clearedShortageIds: [], ...extra });
    const f = fake(); assert.equal((await registerManualShipping(f.rpc, input, { ...base, guard })).body.ok, false); assert.equal(f.calls.length, 0);
  });
}
test("已发手工运单同编号进入原RPC指纹核验，不被handed_over/当前退款状态误挡", async () => {
  const f = fake();
  const facts = { ...base, context: { ...base.context, status: "handed_over" }, guard: null, shipment: { provider: "manual", idempotency_key: input.idempotencyKey, pickup_window: null, provider_order_no: null } };
  assert.equal(manualShippingBlock(facts, L), "already_shipped");
  assert.equal((await registerManualShipping(f.rpc, input, facts)).body.ok, true);
  assert.equal(f.calls.length, 1);
});
test("手工记录带预约信息不能作为重放", async () => {
  const f = fake(); const r = await registerManualShipping(f.rpc, input, { ...base, shipment: { provider: "manual", idempotency_key: input.idempotencyKey, pickup_window: {}, provider_order_no: null } });
  assert.equal(r.body.ok, false); assert.equal(f.calls.length, 0);
});
test("原ManualShipBody拒绝客户端身份、库位和未知字段", () => {
  const b = { provider: "manual", carrier_label: "中通快递", tracking_no: "ZT1234", client_op_id: input.idempotencyKey, lines: [{ fulfillment_item_id: I, quantity: 2 }] };
  assert.equal(ManualShipBody.safeParse(b).success, true);
  for (const extra of [{ user_id: U }, { location_id: L }, { label_required: true }]) assert.equal(ManualShipBody.safeParse({ ...b, ...extra }).success, false);
});