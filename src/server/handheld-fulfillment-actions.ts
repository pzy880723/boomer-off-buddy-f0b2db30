// 手持/网页共用的履约动作：自提备货/核销（既有 RPC）与手工录快递单号（单一事务 RPC）。
// actor 只来自已验证员工会话，库位只来自设备绑定；客户端不得传 user_id/location_id。
import { parsePickupInput, pickupResultMessage } from "@/lib/commerce/pickup-view";

export type Rpc = (fn: string, args: Record<string, unknown>) => Promise<{ data: unknown; error: { message: string } | null }>;
export type ActionResponse = { status: number; body: Record<string, unknown> & { ok: boolean } };

export { PickupRedeemBody, PickupReadyBody, ManualShipBody, FlashDeliverBody } from "@/lib/handheld/fulfillment-actions-schema";

/**
 * 网页旧输入框为自由文本：顺丰/菜鸟的常见写法映射到对应 provider；其余承运商（中通/圆通/韵达…）
 * 原样作为 carrier_label，以 provider=manual 仅登记单号。绝不把其它快递映射成菜鸟。
 */
export function normalizeShipProvider(raw: string): { provider: "sf" | "cainiao" | "manual"; carrierLabel: string | null } | null {
  const label = raw.trim();
  const v = label.toLowerCase();
  if (!label || label.length > 40 || /[\u0000-\u001f\u007f]/.test(label)) return null;
  if (["sf", "顺丰", "顺丰速运", "sf express"].includes(v)) return { provider: "sf", carrierLabel: null };
  if (["cainiao", "菜鸟", "菜鸟裹裹"].includes(v)) return { provider: "cainiao", carrierLabel: null };
  return { provider: "manual", carrierLabel: label };
}

const PICKUP_STATUS: Record<string, number> = {
  redeemed: 200, ready: 200, already_ready: 200,
  invalid_input: 400, forbidden: 403, wrong_location: 403,
  not_found: 404, not_found_fulfillment: 404, rate_limited: 429,
};
export function pickupHttpStatus(result: string): number {
  return PICKUP_STATUS[result] ?? 409;
}

const SHIP_STATUS: Record<string, number> = {
  shipped: 200, delivered: 200, invalid_provider: 400, invalid_tracking_no: 400, invalid_idempotency_key: 400,
  invalid_carrier_label: 400, invalid_note: 400, forbidden: 403, location_forbidden: 403, not_found: 404,
  invalid_lines: 422, qty_exceeded: 422, lines_incomplete: 422, nothing_to_ship: 409, shortage_blocked: 409,
};
export const SHIP_MESSAGES: Record<string, string> = {
  automatic_courier: "自动叫件请使用原快递预约流程，不能手工登记",
  unsupported_method: "该订单不支持普通快递手工登记",
  lines_unpicked: "请先拣齐本门店子单全部应发商品",
  service_unavailable: "子单或快递状态暂时不可用，请用同一操作编号重试",
  shipped: "已登记发货", delivered: "已登记闪送送达", forbidden: "你没有该门店的发货权限", location_forbidden: "该子单不属于本设备门店",
  not_found: "子单不存在", pickup_order: "门店自提订单请使用提货码核销，不能登记快递发货",
  flash_order: "同城闪送订单请使用闪送送达登记，不能登记快递单号",
  not_flash_order: "该子单不是同城闪送订单，请使用快递发货登记",
  invalid_note: "备注格式不正确（1–120 字）",
  unpaid: "订单未付款，不能发货", refund_blocked: "订单退款处理中或已退款，不能发货",
  cancelled: "订单已取消或关闭", after_sale_blocked: "订单售后处理中，不能发货",
  invalid_status: "子单当前状态不能登记发货", already_shipped: "该子单已登记过发货",
  idempotency_conflict: "同一操作编号已用于不同的发货内容", invalid_lines: "发货明细与子单不符",
  qty_exceeded: "发货数量超过该行应发数量", invalid_provider: "承运商类型无效（sf / cainiao / manual）",
  invalid_carrier_label: "请填写快递公司名称（1–40 字）", lines_incomplete: "须一次登记整单全部应发商品及数量",
  nothing_to_ship: "该子单没有应发商品", shortage_blocked: "存在待顾客确认或退款未完成的缺货，暂不能发货",
  invalid_tracking_no: "运单号格式不正确", invalid_idempotency_key: "操作编号格式不正确",
};

function rpcFailure(): ActionResponse {
  return { status: 503, body: { ok: false, result: "service_unavailable", message: "服务暂时不可用，请稍后重试；结果未知时请用同一操作编号重试" } };
}

function pickupResponse(data: unknown): ActionResponse {
  const r = (data ?? {}) as Record<string, unknown>;
  const result = typeof r.result === "string" ? r.result : "unknown";
  const ok = r.ok === true;
  return {
    status: ok ? 200 : pickupHttpStatus(result),
    body: {
      ok, result, message: pickupResultMessage(result),
      ...(typeof r.fulfillment_id === "string" ? { fulfillment_id: r.fulfillment_id } : {}),
      ...(typeof r.order_id === "string" ? { order_id: r.order_id } : {}),
      ...(typeof r.redeemed_at === "string" ? { redeemed_at: r.redeemed_at } : {}),
      replayed: r.replayed === true,
    },
  };
}

export async function handheldPickupRedeem(
  rpc: Rpc,
  i: { actorUserId: string; locationId: string; input: string; idempotencyKey: string; expectedFulfillmentId?: string | null },
): Promise<ActionResponse> {
  const parsed = parsePickupInput(i.input);
  if (!parsed) return { status: 400, body: { ok: false, result: "invalid_input", message: pickupResultMessage("invalid_input") } };
  const { data, error } = await rpc("commerce_pickup_redeem", {
    p_actor_user_id: i.actorUserId, p_location_id: i.locationId,
    p_qr_payload: parsed.kind === "qr" ? parsed.value : null,
    p_code: parsed.kind === "code" ? parsed.value : null,
    p_idempotency_key: i.idempotencyKey, p_expected_fulfillment_id: i.expectedFulfillmentId ?? null,
  });
  return error ? rpcFailure() : pickupResponse(data);
}

export async function handheldPickupReady(
  rpc: Rpc,
  i: { actorUserId: string; locationId: string; fulfillmentId: string; idempotencyKey: string },
): Promise<ActionResponse> {
  const { data, error } = await rpc("commerce_pickup_mark_ready", {
    p_actor_user_id: i.actorUserId, p_location_id: i.locationId,
    p_fulfillment_id: i.fulfillmentId, p_idempotency_key: i.idempotencyKey,
  });
  if (error) return rpcFailure();
  const r = pickupResponse(data);
  if (r.body.result === "not_found") return { status: 404, body: { ...r.body, message: pickupResultMessage("not_found_fulfillment") } };
  return r;
}

export async function manualShip(
  rpc: Rpc,
  i: {
    actorUserId: string; locationId: string | null; fulfillmentId: string; provider: string;
    trackingNo: string; lines: Array<{ fulfillmentItemId: string; quantity: number }>; idempotencyKey: string;
    carrierLabel?: string | null;
  },
): Promise<ActionResponse> {
  const { data, error } = await rpc("commerce_manual_ship_fulfillment", {
    p_actor_user_id: i.actorUserId, p_location_id: i.locationId, p_fulfillment_id: i.fulfillmentId,
    p_provider: i.provider, p_tracking_no: i.trackingNo,
    p_lines: i.lines.map((l) => ({ fulfillment_item_id: l.fulfillmentItemId, quantity: l.quantity })),
    p_idempotency_key: i.idempotencyKey, p_carrier_label: i.carrierLabel ?? null,
  });
  if (error) return rpcFailure();
  const r = (data ?? {}) as Record<string, unknown>;
  const result = typeof r.result === "string" ? r.result : "unknown";
  const ok = r.ok === true;
  return {
    status: ok ? 200 : (SHIP_STATUS[result] ?? 409),
    body: {
      ok, result, message: SHIP_MESSAGES[result] ?? "登记发货失败",
      ...(ok ? { fulfillment_id: r.fulfillment_id, tracking_no: r.tracking_no, replayed: r.replayed === true, shipment: { id: r.shipment_id, fulfillment_id: r.fulfillment_id, provider: r.provider, carrier_label: r.carrier_label ?? null, tracking_no: r.tracking_no, status: "booked" } } : {}),
    },
  };
}

/** 同城闪送到付：人工登记送达，无快递单号；权限/付款/售后/缺货/明细/幂等全部在数据库同一事务内校验。 */
export async function flashDeliver(
  rpc: Rpc,
  i: {
    actorUserId: string; locationId: string | null; fulfillmentId: string;
    lines: Array<{ fulfillmentItemId: string; quantity: number }>; idempotencyKey: string; note?: string | null;
  },
): Promise<ActionResponse> {
  const { data, error } = await rpc("commerce_flash_deliver_fulfillment", {
    p_actor_user_id: i.actorUserId, p_location_id: i.locationId, p_fulfillment_id: i.fulfillmentId,
    p_lines: i.lines.map((l) => ({ fulfillment_item_id: l.fulfillmentItemId, quantity: l.quantity })),
    p_idempotency_key: i.idempotencyKey, p_note: i.note ?? null,
  });
  if (error) return rpcFailure();
  const r = (data ?? {}) as Record<string, unknown>;
  const result = typeof r.result === "string" ? r.result : "unknown";
  const ok = r.ok === true;
  return {
    status: ok ? 200 : (SHIP_STATUS[result] ?? 409),
    body: {
      ok, result, message: SHIP_MESSAGES[result] ?? "登记送达失败",
      ...(ok ? { replayed: r.replayed === true, shipment: { id: r.shipment_id, fulfillment_id: r.fulfillment_id, provider: r.provider, carrier_label: r.carrier_label ?? null, tracking_no: null, status: "booked" } } : {}),
    },
  };
}
