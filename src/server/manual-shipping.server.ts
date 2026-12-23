import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { loadUserRoles, userCanAccessLocation } from "./handheld-auth.server";
import { loadPickGuard, type PickGuard, type FulfillmentContext } from "./handheld-fulfillment-access.server";
import { manualShip, SHIP_MESSAGES, type ActionResponse, type Rpc } from "./handheld-fulfillment-actions";

type Input = Parameters<typeof manualShip>[1];
export type ManualShippingFacts = {
  context: FulfillmentContext;
  authorized: boolean;
  method: string | null;
  courierProvider: string | null;
  shipment: { provider: string; idempotency_key: string; pickup_window: unknown; provider_order_no: string | null } | null;
  guard: PickGuard | null;
};
const READY_STATUSES = ["allocated", "picking", "picked", "packing", "packed", "handover_ready"];

/** 展示能力不是授权凭证；每次登记重新读取，RPC 仍负责锁内校验和内容指纹。 */
export function manualShippingBlock(f: ManualShippingFacts, locationId: string | null): string | null {
  if (!f.authorized) return "forbidden";
  if (locationId !== null && locationId !== f.context.location_id) return "location_forbidden";
  if (f.method === "pickup") return "pickup_order";
  if (f.method === "flash") return "flash_order";
  if (!["shipping", "express"].includes(f.method ?? "")) return "unsupported_method";
  if (f.courierProvider === "sf") return "automatic_courier";
  if (f.courierProvider === "flash") return "flash_order";
  if (f.shipment) return "already_shipped";
  if (!READY_STATUSES.includes(f.context.status)) return "invalid_status";
  if (!f.guard) return "service_unavailable";
  if (!f.guard.can_complete_pick) {
    const reasons = f.guard.blocked_reasons;
    if (reasons.some((reason) => reason.endsWith("load_failed"))) return "service_unavailable";
    if (reasons.includes("order_cancelled")) return "cancelled";
    if (reasons.includes("refund_pending")) return "refund_blocked";
    if (reasons.includes("shortage_pending_customer")) return "shortage_blocked";
    return reasons[0] ?? "lines_unpicked";
  }
  return null;
}

function blocked(result: string): ActionResponse {
  return { status: result === "service_unavailable" ? 503 : ["forbidden", "location_forbidden"].includes(result) ? 403 : result === "not_found" ? 404 : 409,
    body: { ok: false, result, message: SHIP_MESSAGES[result] ?? "该子单尚未拣齐或已有快递预约，不能手工登记发货" } };
}

export async function registerManualShipping(rpc: Rpc, input: Input, facts: ManualShippingFacts): Promise<ActionResponse> {
  if (!facts.authorized) return blocked("forbidden");
  if (input.locationId !== null && input.locationId !== facts.context.location_id) return blocked("location_forbidden");
  if (input.provider !== "manual") return blocked("automatic_courier");
  // 只允许本子单已登记的手工运单回到原 RPC 核对完整指纹；预约、叫件记录不能被当作重放。
  const shipment = facts.shipment;
  if (shipment?.provider === "manual" && shipment.idempotency_key === input.idempotencyKey && !shipment.pickup_window && !shipment.provider_order_no) {
    return manualShip(rpc, input);
  }
  const reason = manualShippingBlock(facts, input.locationId);
  return reason ? blocked(reason) : manualShip(rpc, input);
}

/** 仅 SELECT / 只读 facts RPC；无预约、通知或写入副作用。 */
export async function loadManualShippingFacts(fulfillmentId: string, actorUserId: string): Promise<ManualShippingFacts | null> {
  const { data, error } = await supabaseAdmin.from("fulfillments" as never)
    .select("id, location_id, status, order_id, order:commerce_orders!order_id(order_status,payment_status,fulfillment_method,courier_provider)")
    .eq("id", fulfillmentId).maybeSingle();
  if (error) throw new Error("子单状态暂时不可用");
  if (!data) return null;
  const row = data as unknown as FulfillmentContext & { order: { order_status: string | null; payment_status: string | null; fulfillment_method: string | null; courier_provider: string | null } | null };
  const context: FulfillmentContext = { id: row.id, location_id: row.location_id, status: row.status, order_id: row.order_id,
    order_status: row.order?.order_status ?? null, payment_status: row.order?.payment_status ?? null };
  const roles = await loadUserRoles(actorUserId);
  const authorized = roles.some((role) => ["super_admin", "hq_operator", "store_manager", "store_staff", "warehouse_staff"].includes(role)) && await userCanAccessLocation(actorUserId, row.location_id);
  if (!authorized) return { context, authorized, method: null, courierProvider: null, shipment: null, guard: null };
  const { data: shipment, error: shipmentError } = await supabaseAdmin.from("shipments" as never)
    .select("provider,idempotency_key,pickup_window,provider_order_no").eq("fulfillment_id", fulfillmentId).maybeSingle();
  if (shipmentError) throw new Error("快递预约状态暂时不可用");
  // 拣齐判定沿用现有缺货退款证据；打包状态不改变已拣数量，也不改其他履约方式的状态规则。
  const { guard } = await loadPickGuard({ ...context, status: READY_STATUSES.includes(context.status) ? "picked" : context.status });
  return { context, authorized, method: row.order?.fulfillment_method ?? null, courierProvider: row.order?.courier_provider ?? null,
    shipment: shipment as ManualShippingFacts["shipment"], guard };
}

export async function safeManualShip(input: Input): Promise<ActionResponse> {
  try {
    const facts = await loadManualShippingFacts(input.fulfillmentId, input.actorUserId);
    return facts ? await registerManualShipping(async (fn, args) => {
      const { data, error } = await supabaseAdmin.rpc(fn as never, args as never);
      return { data, error };
    }, input, facts) : blocked("not_found");
  } catch {
    return blocked("service_unavailable");
  }
}