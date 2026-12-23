/**
 * ERP 侧：网店订单门店子单详情、手工发货（快递公司 + 单号 + 本次数量）、缺货申报。
 * 手工发货不依赖电子面单；缺货申报走 SECURITY DEFINER RPC，原子锁定可申报数量。
 */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { computeQuoteFromFacts } from "@/lib/shortage-refund/facts";
import { loadOrderSnapshot, loadQuoteFacts } from "@/lib/shortage-refund/facts.server";
import { shippedLineQuantity } from "@/lib/fulfillment-shipping-view";

export type StoreSubOrderItem = {
  fulfillment_item_id: string;
  order_item_id: string | null;
  title: string;
  image_snapshot: string | null;
  expected_qty: number;
  picked_qty: number;
  shipped_qty: number;
  declared_shortage_qty: number;
  declarable_qty: number;
};

export type StoreSubOrder = {
  fulfillment_id: string;
  code: string;
  status: string;
  location_id: string | null;
  store_name: string | null;
  tracking_no: string | null;
  provider: string | null;
  can_manual_ship: boolean;
  /** 翻筐乐赠礼盲盒件数（随本门店子单一起配货，不另起配送） */
  gift_quantity: number;
  items: StoreSubOrderItem[];
};

export const getOrderStoreSubOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ orderId: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }): Promise<{ order_no: string | null; fulfillment_method: string; shops: StoreSubOrder[] }> => {
    const { loadManualShippingFacts, manualShippingBlock } = await import("@/server/manual-shipping.server");
    const { data: order } = await supabaseAdmin
      .from("commerce_orders" as never)
      .select("id, order_no, fulfillment_method")
      .eq("id", data.orderId)
      .maybeSingle();
    if (!order) throw new Error("订单不存在");

    const { data: fulfillments } = await supabaseAdmin
      .from("fulfillments" as never)
      .select(
        "id, code, status, location_id, location:inv_locations!location_id(name), items:fulfillment_items(id, order_item_id, expected_qty, picked_qty), shipments(provider, tracking_no, created_at)",
      )
      .eq("order_id", data.orderId);

    const rows = (fulfillments ?? []) as unknown as Array<{
      id: string;
      code: string;
      status: string;
      location_id: string | null;
      location: { name: string } | null;
      items: Array<{ id: string; order_item_id: string | null; expected_qty: number; picked_qty: number }>;
      shipments: Array<{ provider: string | null; tracking_no: string | null; created_at: string }>;
    }>;
    const manualFacts = new Map(await Promise.all(rows.map(async (row) => [row.id, await loadManualShippingFacts(row.id, context.userId)] as const)));
    const visibleRows = rows.filter((row) => manualFacts.get(row.id)?.authorized);

    const orderItemIds = rows.flatMap((row) => row.items.map((i) => i.order_item_id).filter(Boolean)) as string[];
    const { data: orderItems } = orderItemIds.length
      ? await supabaseAdmin
          .from("commerce_order_items" as never)
          .select("id, title_snapshot, image_snapshot")
          .in("id", orderItemIds)
      : { data: [] };
    const titleById = new Map(
      ((orderItems as { id: string; title_snapshot: string; image_snapshot: string | null }[] | null) ?? []).map(
        (row) => [row.id, row],
      ),
    );

    const fulfillmentItemIds = rows.flatMap((row) => row.items.map((i) => i.id));
    const { data: shortages } = fulfillmentItemIds.length
      ? await supabaseAdmin
          .from("fulfillment_shortages" as never)
          .select("fulfillment_item_id, quantity, status")
          .in("fulfillment_item_id", fulfillmentItemIds)
      : { data: [] };
    const declared = new Map<string, number>();
    for (const row of ((shortages as { fulfillment_item_id: string; quantity: number; status: string }[] | null) ??
      [])) {
      if (row.status === "withdrawn") continue;
      declared.set(row.fulfillment_item_id, (declared.get(row.fulfillment_item_id) ?? 0) + row.quantity);
    }

    // 翻筐乐赠礼盲盒：按门店分配数量（候选迁移 0046 未应用时表不存在，按 0 处理）。
    const { data: giftRows, error: giftError } = await supabaseAdmin
      .from("commerce_order_gift_allocations" as never)
      .select("location_id, quantity")
      .eq("order_id", data.orderId);
    const giftByLocation = new Map<string, number>();
    if (!giftError) {
      for (const row of (giftRows as { location_id: string; quantity: number }[] | null) ?? []) {
        giftByLocation.set(row.location_id, (giftByLocation.get(row.location_id) ?? 0) + row.quantity);
      }
    }

    return {
      order_no: (order as { order_no: string | null }).order_no ?? null,
      fulfillment_method: (order as { fulfillment_method?: string }).fulfillment_method ?? "shipping",
      shops: visibleRows.map((row) => {
        const shipment = [...row.shipments].sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
        return {
          fulfillment_id: row.id,
          code: row.code,
          status: row.status,
          location_id: row.location_id,
          store_name: row.location?.name ?? null,
          tracking_no: shipment?.tracking_no ?? null,
          provider: shipment?.provider ?? null,
          can_manual_ship: manualShippingBlock(manualFacts.get(row.id)!, null) === null,
          gift_quantity: row.location_id ? giftByLocation.get(row.location_id) ?? 0 : 0,
          items: row.items.map((item) => {
            const declaredQty = declared.get(item.id) ?? 0;
            const snapshot = item.order_item_id ? titleById.get(item.order_item_id) : undefined;
            return {
              fulfillment_item_id: item.id,
              order_item_id: item.order_item_id,
              title: snapshot?.title_snapshot ?? "商品",
              image_snapshot: snapshot?.image_snapshot ?? null,
              expected_qty: item.expected_qty ?? 0,
              picked_qty: item.picked_qty ?? 0,
              shipped_qty: shippedLineQuantity(row.status, shipment?.tracking_no ?? null, item.picked_qty ?? 0),
              declared_shortage_qty: declaredQty,
              declarable_qty: Math.max(0, (item.expected_qty ?? 0) - (item.picked_qty ?? 0) - declaredQty),
            };
          }),
        };
      }),
    };
  });

export const manualShipStoreSubOrder = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z
      .object({
        fulfillmentId: z.string().uuid(),
        provider: z.string().trim().min(1).max(60),
        trackingNo: z.string().trim().min(4).max(64),
        clientOpId: z.string().trim().min(6).max(80),
        lines: z
          .array(z.object({ fulfillmentItemId: z.string().uuid(), quantity: z.number().int().min(1) }))
          .min(1),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    // 与手持共用同一事务 RPC：门店权限、付款/售后/自提、数量与幂等全部在数据库内一次完成。
    const { normalizeShipProvider } = await import("@/server/handheld-fulfillment-actions");
    const { safeManualShip } = await import("@/server/manual-shipping.server");
    const carrier = normalizeShipProvider(data.provider);
    if (!carrier) throw new Error("请填写快递公司名称（1–40 字）");
    const res = await safeManualShip({
      actorUserId: context.userId,
      locationId: null,
      fulfillmentId: data.fulfillmentId,
      provider: carrier.provider,
      carrierLabel: carrier.carrierLabel,
      trackingNo: data.trackingNo,
      lines: data.lines,
      idempotencyKey: data.clientOpId,
    });
    if (!res.body.ok) throw new Error(String(res.body.message));
    return { ok: true as const, replayed: res.body.replayed === true, shipment: res.body.shipment as { id: string; provider: string; tracking_no: string } };
  });

// 同城闪送到付：人工登记送达，无需快递单号；与手持共用同一事务 RPC。
export const flashDeliverStoreSubOrder = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z
      .object({
        fulfillmentId: z.string().uuid(),
        clientOpId: z.string().trim().min(6).max(80),
        note: z.string().trim().max(120).optional(),
        lines: z
          .array(z.object({ fulfillmentItemId: z.string().uuid(), quantity: z.number().int().min(1) }))
          .min(1),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { flashDeliver } = await import("@/server/handheld-fulfillment-actions");
    const res = await flashDeliver(supabaseAdmin.rpc.bind(supabaseAdmin) as never, {
      actorUserId: context.userId,
      locationId: null,
      fulfillmentId: data.fulfillmentId,
      lines: data.lines,
      idempotencyKey: data.clientOpId,
      note: data.note ?? null,
    });
    if (!res.body.ok) throw new Error(String(res.body.message));
    return { ok: true as const, replayed: res.body.replayed === true, shipment: res.body.shipment as { id: string; provider: string } };
  });

export const reportStoreShortage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z
      .object({
        fulfillmentId: z.string().uuid(),
        fulfillmentItemId: z.string().uuid(),
        quantity: z.number().int().min(1),
        reason: z.string().trim().min(1).max(200),
        clientOpId: z.string().trim().min(6).max(80),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { data: item } = await supabaseAdmin
      .from("fulfillment_items" as never)
      .select("id, order_item_id, fulfillment_id")
      .eq("id", data.fulfillmentItemId)
      .maybeSingle();
    const itemRow = item as { id: string; order_item_id: string | null; fulfillment_id: string } | null;
    if (!itemRow || itemRow.fulfillment_id !== data.fulfillmentId) throw new Error("缺货明细与子单不符");

    const { data: fulfillment } = await supabaseAdmin
      .from("fulfillments" as never)
      .select("id, order_id, location_id")
      .eq("id", data.fulfillmentId)
      .maybeSingle();
    const fRow = fulfillment as { order_id: string; location_id: string | null } | null;
    if (!fRow) throw new Error("子单不存在");

    const orderRow = await loadOrderSnapshot(fRow.order_id);
    if (!orderRow) throw new Error("订单不存在");

    // 与旧单补报价共用同一条安全报价路径（同样的去重、上限、同组运费防重口径）
    const { facts, snapshots } = await loadQuoteFacts(orderRow);
    const shortageItemId = itemRow.order_item_id ?? "";
    const snapshot = snapshots.get(shortageItemId);
    const quote = computeQuoteFromFacts(facts, {
      shortageId: null,
      orderItemId: shortageItemId,
      locationId: fRow.location_id,
      quantity: data.quantity,
    });

    const { data: result, error } = await supabaseAdmin.rpc("shortage_report_v1" as never, {
      p_fulfillment_id: data.fulfillmentId,
      p_fulfillment_item_id: data.fulfillmentItemId,
      p_quantity: data.quantity,
      p_reason: data.reason,
      p_client_op_id: data.clientOpId,
      p_reported_by: context.userId,
      p_device_id: null,
      p_quote: {
        ...quote,
        product_name: snapshot?.title_snapshot ?? null,
        image_ref: snapshot?.image_snapshot ?? null,
      },
    } as never);
    if (error) throw new Error(error.message);
    return { ok: true as const, result };
  });
