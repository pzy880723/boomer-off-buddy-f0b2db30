// 必须独立 bun test 本文件：模块替身完全阻断设备心跳、数据库与真实发货。
import { mock, test, beforeEach } from "bun:test";
import assert from "node:assert/strict";
const configs = new Map();
mock.module("@tanstack/react-router", () => ({ createFileRoute: (path) => (config) => { configs.set(path, config); return config; } }));
const F = "33333333-3333-4333-8333-333333333333", U = "11111111-1111-4111-8111-111111111111", L = "22222222-2222-4222-8222-222222222222", I = "44444444-4444-4444-8444-444444444444";
let deviceOk = true, sessionOk = true, staffOk = true;
let detailStatus = "handed_over", manualAvailable = false;
const calls = [];
const body = { ok: true, result: "shipped", fulfillment_id: F, tracking_no: "ZT1234", replayed: false };
mock.module("@/server/handheld-auth.server", () => ({
  HANDHELD_CORS: {},
  authenticateDevice: async () => deviceOk ? { ok: true, device: { location_id: L } } : { ok: false, response: Response.json({ ok: false }, { status: 401 }) },
  resolveSessionUser: async () => sessionOk ? { user_id: U } : null,
  err: (message, status) => Response.json({ ok: false, message }, { status }),
  ok: (data) => Response.json({ ok: true, data }),
}));
mock.module("@/server/handheld-fulfillment.server", () => ({ requireStaffAtDeviceLocation: async (_device, session) => !session ? { ok: false, response: Response.json({ ok: false }, { status: 401 }) } : staffOk ? { ok: true, userId: U, locationId: L } : { ok: false, response: Response.json({ ok: false }, { status: 403 }) } }));
mock.module("@/server/manual-shipping.server", () => ({
  safeManualShip: async (i) => { calls.push(i); return { status: 200, body }; },
  loadManualShippingFacts: async () => ({}),
  manualShippingBlock: () => manualAvailable ? null : "already_shipped",
}));
mock.module("@/server/handheld-fulfillment-access.server", () => ({
  FULFILLMENT_WORKFLOW_VERSION: 1,
  authorizeFulfillment: async () => ({ ok: true, userId: U, isHq: false, scope: `location:${L}`, fulfillment: { id: F, location_id: L, status: detailStatus } }),
  evaluateFulfillmentAccess: () => ({ ok: true }),
  loadPickGuard: async () => ({ guard: { can_complete_pick: false, blocked_reasons: [], unpicked_line_count: 0, pending_customer_count: 0, refund_pending_count: 0 }, shortageByItem: new Map() }),
}));
mock.module("@/lib/sku-image-resolver.server", () => ({ signSkuImagePaths: async () => [] }));
mock.module("@/server/handheld-orders.server", () => ({ pickImageUrl: () => null }));
mock.module("@/integrations/supabase/client.server", () => ({ supabaseAdmin: {
  from: (table) => {
    const q = {};
    for (const method of ["select", "eq", "order", "limit"]) q[method] = () => q;
    q.maybeSingle = async () => ({ error: null, data: table === "fulfillments"
      ? { id: F, status: detailStatus, location_id: L, items: [], pickup_window: { note: "synthetic-existing-booking" } }
      : { provider: "manual", tracking_no: "ZT1234" } });
    return q;
  },
} }));
await import("../routes/api/public/handheld/fulfillments.$id.manual-ship");
await import("../routes/api/public/handheld/fulfillments.$id");
const handler = configs.get("/api/public/handheld/fulfillments/$id/manual-ship").server.handlers.POST;
const valid = { provider: "manual", carrier_label: "中通快递", tracking_no: "ZT1234", client_op_id: "offline-op-1", lines: [{ fulfillment_item_id: I, quantity: 2 }] };
const invoke = (b = valid) => handler({ request: new Request("http://offline.invalid", { method: "POST", body: JSON.stringify(b) }), params: { id: F } });
beforeEach(() => { deviceOk = sessionOk = staffOk = true; calls.length = 0; detailStatus = "handed_over"; manualAvailable = false; });
test("实际POST handler直接返回manualShip body，不包data，身份库位来自服务端", async () => {
  const r = await invoke(); assert.equal(r.status, 200); assert.deepEqual(await r.json(), body);
  assert.equal(calls[0].actorUserId, U); assert.equal(calls[0].locationId, L); assert.equal(calls[0].fulfillmentId, F);
});
test("无有效设备不登记", async () => { deviceOk = false; assert.equal((await invoke()).status, 401); assert.equal(calls.length, 0); });
test("无有效员工不登记", async () => { sessionOk = false; assert.equal((await invoke()).status, 401); assert.equal(calls.length, 0); });
test("无本店权限不登记", async () => { staffOk = false; assert.equal((await invoke()).status, 403); assert.equal(calls.length, 0); });
test("客户端伪造身份库位被原schema拒绝", async () => { assert.equal((await invoke({ ...valid, user_id: U, location_id: L })).status, 400); assert.equal(calls.length, 0); });
test("实际GET可读已发运子单，能力false，原预约信息与运单保留，无写调用", async () => {
  const get = configs.get("/api/public/handheld/fulfillments/$id").server.handlers.GET;
  const r = await get({ request: new Request("http://offline.invalid"), params: { id: F } });
  assert.equal(r.status, 200); const b = await r.json();
  assert.equal(b.data.status, "handed_over"); assert.equal(b.data.can_manual_ship, false);
  assert.equal(b.data.tracking_no, "ZT1234"); assert.deepEqual(b.data.pickup_window, { note: "synthetic-existing-booking" }); assert.equal(calls.length, 0);
});
test("实际GET返回布尔can_manual_ship仅作显示", async () => {
  detailStatus = "packed"; manualAvailable = true;
  const get = configs.get("/api/public/handheld/fulfillments/$id").server.handlers.GET;
  const b = await (await get({ request: new Request("http://offline.invalid"), params: { id: F } })).json();
  assert.equal(b.data.can_manual_ship, true); assert.equal(calls.length, 0);
});