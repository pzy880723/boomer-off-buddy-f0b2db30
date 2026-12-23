/**
 * 从 schemas.ts 生成 OpenAPI 3.1 文档。
 * 任何字段变动，先改 schemas.ts，然后运行 `bun run sdk:check` 检查漂移。
 */
import { createDocument, type ZodOpenApiObject } from "zod-openapi";
import * as z from "zod";
import { CustomTransferRequest, CustomTransferResponseSchema } from "../custom-transfer-contract";
import { ProductContentRequest } from "../product-content";
import { FlashDeliverBody, ManualShipBody, PickupReadyBody, PickupRedeemBody } from "./fulfillment-actions-schema";
import { workItemsInput } from './work-items';
import { UnreadCountsData } from "./unread-counts";
import {
  ItemDeleteReq,
  ItemDeleteRes,
  ItemCapabilitiesRes,
  ItemPatchReq,
  ItemPatchRes,
} from "./item-edit-schemas";
import {
  AiListingImageReq,
  AiListingImageRes,
  AiRecognizeReq,
  AiTitleReq,
  AiTitleRes,
  AiRecognizeRes,
  AuthMeRes,
  AuthPingRes,
  AuthRefreshReq,
  AuthRefreshRes,
  AttachImagesReq,
  ContentGenerateReq,
  ContentGenerateRes,
  AttachImagesRes,
  LabelTemplatesRes,
  LabelTemplateCreateReq,
  LabelTemplateUpdateReq,
  LabelTemplateRes,
  LabelTemplateDeleteRes,
  LabelTemplateSetDefaultRes,
  BootstrapReq,
  BootstrapRes,
  OtpSendReq,
  OtpSendRes,
  OtpVerifyReq,
  OtpVerifyWebRes,
  DiagReportReq,
  DiagReportRes,
  ErrorResponse,
  HandheldErrorCode,
  InboundScanReq,
  InboundScanRes,
  LocationsRes,
  LocationSwitchReq,
  LocationSwitchRes,
  LoginReq,
  LoginRes,
  NotificationsSinceQuery,
  NotificationsSinceRes,
  RfidBatchStockInReq,
  RfidBatchStockInRes,
  RfidBindReq,
  RfidBindRes,
  RfidStockInReq,
  RfidStockInRes,
  RfidTransferReq,
  RfidTransferRes,
  SkuByEpcQuery,
  SkuByEpcRes,
  SkuDetailRes,
  SetListingStatusReq,
  SetListingStatusRes,
  RestockReq,
  RestockRes,
  SkuSearchQuery,
  SkuSearchRes,
  ProductLookupQuery,
  ProductLookupRes,
  ProductsQuery,
  ProductsRes,
  GlobalStockQuery,
  GlobalStockRes,
  SmartCreateReq,
  SmartCreateRes,
  StocktakeOpenReq,
  StocktakeOpenRes,
  StocktakeScanReq,
  StocktakeScanRes,
  StocktakeSubmitReq,
  StocktakeSubmitRes,
  SyncStatusRes,
  SyncYouzanReq,
  SyncYouzanRes,
  TransferConfirmReq,
  TransferReceiveConfirmRes,
  TransferScanReq,
  TransferScanRes,
  TransferShipConfirmRes,
  SignReadUrlReq,
  SignReadUrlRes,
  UploadImageReq,
  UploadImageRes,
  ParcelListQuery,
  ParcelListRes,
  ParcelCountsRes,
  ParcelDetailRes,
  ParcelPackPiecesReq,
  ParcelPackPiecesRes,
  ParcelEstimateRes,
  StorefrontCreateOrderReq,
  StorefrontCreateOrderRes,
  StorefrontErrorResponse,
  StorefrontOrderDetailRes,
  StorefrontOrdersRes,
  StorefrontProductRes,
  StorefrontProductsQuery,
  StorefrontProductsRes,
  StorefrontTaxonomyQuery,
  StorefrontTaxonomyRes,
} from "./schemas";

const SECURITY = [{ DeviceToken: [], SessionToken: [] }];

const ERROR_RESPONSES = {
  "400": {
    description: "入参不合法（code: invalid_body / validation_error）",
    content: { "application/json": { schema: ErrorResponse } },
  },
  "401": {
    description: "缺少 / 无效 token（code: unauthorized）",
    content: { "application/json": { schema: ErrorResponse } },
  },
  "403": {
    description: "设备被停用 / 库位/角色不匹配（code: unauthorized_location）",
    content: { "application/json": { schema: ErrorResponse } },
  },
  "404": {
    description: "资源不存在（code: not_found / unlinked）",
    content: { "application/json": { schema: ErrorResponse } },
  },
  "409": {
    description: "状态冲突（code: already_exists / transfer_required）",
    content: { "application/json": { schema: ErrorResponse } },
  },
  "422": {
    description: "校验失败（数量不一致等，code: validation_error）",
    content: { "application/json": { schema: ErrorResponse } },
  },
  "429": {
    description: "限流（code: rate_limited / ai_credits_exhausted）",
    content: { "application/json": { schema: ErrorResponse } },
  },
  "500": {
    description: "服务端错误（code: internal_error）",
    content: { "application/json": { schema: ErrorResponse } },
  },
};

const STOREFRONT_ERROR_RESPONSES = {
  "400": {
    description: "请求参数错误",
    content: { "application/json": { schema: StorefrontErrorResponse } },
  },
  "401": {
    description: "商城用户未登录或会话失效",
    content: { "application/json": { schema: StorefrontErrorResponse } },
  },
  "404": {
    description: "商品或订单不存在",
    content: { "application/json": { schema: StorefrontErrorResponse } },
  },
  "409": {
    description: "库存冲突或商品不可售",
    content: { "application/json": { schema: StorefrontErrorResponse } },
  },
  "422": {
    description: "业务规则校验失败",
    content: { "application/json": { schema: StorefrontErrorResponse } },
  },
  "500": {
    description: "服务端错误",
    content: { "application/json": { schema: StorefrontErrorResponse } },
  },
};

const StorefrontCreatePaymentReq = z.object({
  order_id: z.string().uuid(),
  provider: z.enum(["wechat", "alipay"]),
  client_context: z
    .object({
      platform: z.enum(["app", "miniapp", "web"]),
      openid: z.string().min(1).max(200).optional(),
      return_url: z.string().url().optional(),
    })
    .default({ platform: "app" }),
});

const StorefrontCreatePaymentRes = z.object({
  ok: z.literal(true),
  data: z.object({
    payment: z.object({
      id: z.string().uuid(),
      order_id: z.string().uuid(),
      provider: z.enum(["wechat", "alipay"]),
      status: z.string(),
      amount: z.number(),
      currency: z.string(),
      provider_transaction_id: z.string(),
      created_at: z.string(),
    }),
    payment_payload: z.record(z.string(), z.unknown()),
    expires_at: z.string(),
  }),
});

const StorefrontPaymentCallbackReq = z.object({
  event_id: z.string().min(1).max(200),
  event_type: z.string().min(1).max(100),
  transaction_id: z.string().min(1).max(200),
  merchant_order_no: z.string().min(1).max(100),
  status: z.enum(["succeeded", "failed", "cancelled"]),
  amount: z.number().positive(),
  paid_at: z.string().datetime().optional(),
  failure_code: z.string().max(100).optional(),
  failure_message: z.string().max(500).optional(),
});

const StorefrontPaymentCallbackRes = z.object({
  ok: z.literal(true),
  replayed: z.boolean().optional(),
});

const PosSaleItem = z.object({
  sku_id: z.string().uuid(),
  quantity: z.number().int().min(1).max(999),
});
const PosDiscount = z.object({
  type: z.enum(["amount", "percentage", "final_price"]),
  value: z.number().nonnegative(),
  reason: z.string().min(2).max(200),
});
const PosQrOrderBody = z.object({
  location_id: z.string().uuid(),
  shift_id: z.string().uuid(),
  provider: z.enum(["wechat", "alipay"]),
  client_op_id: z.string().min(8).max(100),
  items: z.array(PosSaleItem).min(1).max(100),
  customer_id: z.string().uuid().optional(),
  note: z.string().max(500).optional(),
  authorization_id: z.string().uuid().optional(),
  discount: PosDiscount.optional(),
});
const PosMicropayBody = PosQrOrderBody.extend({
  auth_code: z.string().min(16).max(24).describe("客户微信/支付宝付款码；服务端不落明文"),
});
const PosPaymentReceipt = z.object({
  order_id: z.string().uuid(),
  order_no: z.string(),
  receipt_no: z.string().nullable(),
  total_amount: z.number(),
  subtotal: z.number(),
  discount_total: z.number(),
  payment_provider: z.string(),
  provider_transaction_id: z.string().nullable(),
  paid_at: z.string().nullable(),
  location_name: z.string(),
  cashier_name: z.string(),
  customer_name: z.string().nullable().optional(),
  items: z.array(
    z.object({
      name: z.string(),
      sku_code: z.string().nullable(),
      quantity: z.number(),
      unit_price: z.number(),
      line_total: z.number(),
    }),
  ),
});
const PosPaymentAttemptRes = z.object({
  ok: z.literal(true),
  data: z.object({
    id: z.string().uuid(),
    provider: z.enum(["wechat", "alipay"]),
    mode: z.enum(["merchant_scan", "customer_scan"]),
    status: z.enum(["pending", "user_paying", "paid", "failed", "closed", "expired"]),
    amount: z.number(),
    out_trade_no: z.string(),
    provider_transaction_id: z.string().nullable(),
    qr_content: z.string().nullable(),
    code_url: z.string().nullable(),
    expires_at: z.string().nullable(),
    order_id: z.string().uuid().nullable(),
    message: z.string().nullable().optional(),
    error_code: z.string().nullable().optional(),
    receipt: PosPaymentReceipt.optional(),
  }),
});

const jsonBody = (schema: z.ZodType) => ({ content: { "application/json": { schema } } });
/** v1.11 新增接口的通用响应外壳（详细字段见各接口 description）。 */
const AnyOkRes = z.object({ ok: z.literal(true), data: z.unknown() });
const jsonRes = (description: string, schema: z.ZodType) => ({
  description,
  content: { "application/json": { schema } },
});

const document: ZodOpenApiObject = {
  openapi: "3.1.0",
  info: {
    title: "Boomer Off — Public API",
    version: "1.17.0",
    description: `
本文档覆盖：

- \`/api/public/handheld/*\`：ERP 手持终端接口。
- \`/api/public/storefront/*\`：自营商城商品、分类和订单接口。

## 手持终端鉴权
手持终端业务请求带：

\`\`\`
X-Device-Token: <设备 token>
X-Session-Token: <操作员 session token>
\`\`\`

## 商城鉴权

- 商品和分类接口公开读取。
- 订单接口使用 \`Authorization: Bearer <腾讯云消费者 JWT>\`。
- 消费者 JWT 由独立身份服务签发，ERP 通过 JWKS 验签，不复用 ERP 员工账号。
- 创建订单和支付还必须带 \`Idempotency-Key\`。

## 统一响应

\`\`\`json
{ "ok": true, "data": { ... } }
{ "ok": false, "error": "...", "...": "..." }
\`\`\`

## 字段同步约定

服务端的 Zod schema 是唯一真源（\`src/lib/handheld/schemas.ts\`）。
本文档 + APP 端 SDK 都从它生成。改字段流程：

1. 改 \`schemas.ts\`
2. 运行 \`bun run sdk:gen\` 生成新的 \`openapi.snapshot.json\` 和 TS 类型
3. APP 端拉取 \`/api/public/handheld/openapi.json\` 重新生成本地 SDK
`.trim(),
  },
  servers: [
    { url: "https://boomer-off-buddy.lovable.app", description: "Production" },
    {
      url: "https://project--2158bffa-7f82-4bc6-9df9-c59319d262f7-dev.lovable.app",
      description: "Preview",
    },
  ],
  components: {
    schemas: {
      HandheldErrorCode,
    },
    securitySchemes: {
      DeviceToken: {
        type: "apiKey",
        in: "header",
        name: "X-Device-Token",
        description: "设备 token，由后台「手持终端」页面颁发。所有写请求必须带。",
      },
      SessionToken: {
        type: "apiKey",
        in: "header",
        name: "X-Session-Token",
        description:
          "操作员 Supabase access_token（来自 /auth/login）。所有写请求 + AI 请求都必须带；ERP 会按此关联操作员审计。",
      },
      StorefrontBearer: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description: "腾讯云消费者身份服务签发的 RS256 JWT。ERP 使用 CONSUMER_AUTH_JWKS_URL 验签。",
      },
    },
  },
  security: SECURITY,
  tags: [
    { name: "鉴权", description: "设备心跳与登录信息" },
    { name: "账号", description: "操作员登录、可见库位、当前库位切换（v1.1+）" },
    { name: "SKU", description: "SKU 查询" },
    { name: "AI", description: "拍照识别商品 + 出上架主图（v1.1+）" },
    { name: "图片", description: "签名上传图片到 Storage（v1.1+）" },
    { name: "商品", description: "智能上架 + 有赞同步状态（v1.1+）" },
    { name: "入库", description: "扫码自动入库（仅 warehouse 设备）" },
    { name: "盘点", description: "门店 / 仓库盘点流程" },
    { name: "调拨", description: "库位间调拨：发出方扫描 → 发出方确认 → 收货方扫描 → 收货方确认" },
    { name: "RFID", description: "EPC 单点操作（v1.1+）" },
    { name: "通知", description: "APP 主动轮询的事件（v1.2+）" },
    { name: "诊断", description: "APP 上报 crash / 网络错误 / 设备状态（v1.2+）" },
    { name: "日本小包", description: "只读；仅 super_admin 可用（v1.6+）" },
    { name: "商城商品", description: "消费者商城公开商品与统一分类" },
    { name: "商城订单", description: "消费者商城订单；需要 Bearer 用户会话" },
    { name: "商城支付", description: "消费者支付发起与支付网关签名回调" },
    { name: "收银支付", description: "POS 微信/支付宝主扫与客扫收款（v1.8+）" },
  ],

  paths: {
    "/api/public/storefront/products": {
      get: {
        tags: ["商城商品"],
        summary: "商城商品列表",
        description:
          "只返回已发布且当前门店库存大于 0 的商品。分类、品牌、facet 与 ERP 主数据共用同一套编码。",
        security: [],
        requestParams: { query: StorefrontProductsQuery },
        responses: {
          "200": jsonRes("OK", StorefrontProductsRes),
          ...STOREFRONT_ERROR_RESPONSES,
        },
      },
    },
    "/api/public/storefront/products/{id}": {
      get: {
        tags: ["商城商品"],
        summary: "商城商品详情",
        security: [],
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        responses: {
          "200": jsonRes("OK", StorefrontProductRes),
          ...STOREFRONT_ERROR_RESPONSES,
        },
      },
    },
    "/api/public/storefront/taxonomy": {
      get: {
        tags: ["商城商品"],
        summary: "商城分类、品牌与筛选维度",
        description:
          "返回 ERP 当前启用的主分类/叶子分类、品牌和 facet；传 primary_category 时按适用范围过滤。",
        security: [],
        requestParams: { query: StorefrontTaxonomyQuery },
        responses: {
          "200": jsonRes("OK", StorefrontTaxonomyRes),
          ...STOREFRONT_ERROR_RESPONSES,
        },
      },
    },
    "/api/public/storefront/orders": {
      get: {
        tags: ["商城订单"],
        summary: "当前用户订单列表",
        security: [{ StorefrontBearer: [] }],
        responses: {
          "200": jsonRes("OK", StorefrontOrdersRes),
          ...STOREFRONT_ERROR_RESPONSES,
        },
      },
      post: {
        tags: ["商城订单"],
        summary: "创建商城订单并锁定库存",
        security: [{ StorefrontBearer: [] }],
        parameters: [
          {
            name: "Idempotency-Key",
            in: "header",
            required: true,
            schema: { type: "string" },
            description: "同一次下单重试必须复用相同值。",
          },
        ],
        requestBody: jsonBody(StorefrontCreateOrderReq),
        responses: {
          "201": jsonRes("Created", StorefrontCreateOrderRes),
          ...STOREFRONT_ERROR_RESPONSES,
        },
      },
    },
    "/api/public/storefront/orders/{id}": {
      get: {
        tags: ["商城订单"],
        summary: "当前用户订单详情",
        security: [{ StorefrontBearer: [] }],
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        responses: {
          "200": jsonRes("OK", StorefrontOrderDetailRes),
          ...STOREFRONT_ERROR_RESPONSES,
        },
      },
    },
    "/api/public/storefront/payments": {
      post: {
        tags: ["商城支付"],
        summary: "为商城订单创建支付",
        description:
          "通过服务端支付网关适配器创建微信或支付宝支付。APP 只消费 payment_payload，不持有商户密钥。",
        security: [{ StorefrontBearer: [] }],
        parameters: [
          {
            name: "Idempotency-Key",
            in: "header",
            required: true,
            schema: { type: "string" },
            description: "同一次支付发起重试必须复用相同值。",
          },
        ],
        requestBody: jsonBody(StorefrontCreatePaymentReq),
        responses: {
          "201": jsonRes("Created", StorefrontCreatePaymentRes),
          "502": {
            description: "支付网关响应失败",
            content: { "application/json": { schema: StorefrontErrorResponse } },
          },
          "503": {
            description: "支付网关尚未配置",
            content: { "application/json": { schema: StorefrontErrorResponse } },
          },
          ...STOREFRONT_ERROR_RESPONSES,
        },
      },
    },
    "/api/public/storefront/payments/callback/{provider}": {
      post: {
        tags: ["商城支付"],
        summary: "支付网关签名回调",
        description:
          "支付网关调用。服务端校验原始请求体的 HMAC-SHA256 签名、金额及事件幂等后完成订单。",
        security: [],
        requestParams: {
          path: z.object({ provider: z.enum(["wechat", "alipay"]) }),
        },
        parameters: [
          {
            name: "X-Payment-Signature",
            in: "header",
            required: true,
            schema: { type: "string" },
            description: "原始 JSON 请求体的 HMAC-SHA256 十六进制签名。",
          },
        ],
        requestBody: jsonBody(StorefrontPaymentCallbackReq),
        responses: {
          "200": jsonRes("OK", StorefrontPaymentCallbackRes),
          "503": {
            description: "支付回调密钥尚未配置",
            content: { "application/json": { schema: StorefrontErrorResponse } },
          },
          ...STOREFRONT_ERROR_RESPONSES,
        },
      },
    },
    "/api/public/handheld/auth/ping": {
      post: {
        tags: ["鉴权"],
        summary: "设备心跳 / 登录信息",
        description:
          "APP 启动时调用一次。返回当前设备绑定的库位信息，决定界面是「仓库模式」还是「门店模式」。",
        responses: { "200": jsonRes("OK", AuthPingRes), ...ERROR_RESPONSES },
      },
      get: {
        tags: ["鉴权"],
        summary: "设备心跳 / 登录信息（GET 别名）",
        responses: { "200": jsonRes("OK", AuthPingRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/sku/by-epc": {
      get: {
        tags: ["SKU"],
        summary: "按 EPC 查询 SKU",
        description: "已知 EPC 返回 SKU + 当前库位；未知 EPC 返回是否在待认领队列。",
        requestParams: { query: SkuByEpcQuery },
        responses: { "200": jsonRes("OK", SkuByEpcRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/sku/search": {
      get: {
        tags: ["SKU"],
        summary: "搜索 SKU",
        description:
          "按 sku_code / name 模糊匹配，最多返回 20 条；返回 image_url / image_paths / images，APP 可直接展示主图。",
        requestParams: { query: SkuSearchQuery },
        responses: { "200": jsonRes("OK", SkuSearchRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/products": {
      get: {
        tags: ["商品"],
        summary: "商品总账列表（含多库位库存与图片）",
        description:
          "必须携带设备及员工会话。默认按设备当前库位；明确传 location_id 时按该库位筛选，即使总部账号也不绕过。scope=all 仅总部角色可用，查看总部及所有门店；authorized 是 current_location 的兼容别名。售罄/下架也要求真实库位关联，标准商品保留 Vintage 门店公共价格组。响应 scope 为 location:<id> 或 all，stocks 返回实际库位名称和 stock_qty。counts 与当前范围及 q/category/status/has_image 一致、不受 type 影响。支持排序和分页，standard 的 editable 恒为 false。",
        requestParams: { query: ProductsQuery },
        responses: { "200": jsonRes("OK", ProductsRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/global-stock": {
      get: {
        tags: ["商品"],
        summary: "全局库存矩阵（总仓账号专用）",
        description:
          "仅 super_admin / hq_operator 可用；其他角色返回 403。按 type Tab 返回：locations 全量、items[].stocks 是 {location_id: qty} 字典、summary 汇总（sku_count/total_qty/out_of_stock/low_stock）。支持 q/category/stock_state(all|out|low)/low_threshold/page/page_size。",
        requestParams: { query: GlobalStockQuery },
        responses: { "200": jsonRes("OK", GlobalStockRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/products/lookup": {
      get: {
        tags: ["商品"],
        summary: "扫码或关键词查商品详情",
        description:
          "员工会话及库位隔离规则与 /products 一致。优先用 code 匹配 barcode / sku_code / EPC / QR JSON；兼容 q 关键词，仅返回当前授权范围内商品。返回结构与 /products.items[] 同构，并增加实际 scope。",
        requestParams: { query: ProductLookupQuery },
        responses: { "200": jsonRes("OK", ProductLookupRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/inbound/scan": {
      post: {
        tags: ["入库"],
        summary: "扫码入库（仓库设备专用）",
        description:
          "对每个 EPC：已知 SKU 且未在当前仓库 → +1 movement；已在当前仓库 → duplicated；未知 → 进入「待认领 EPC」队列。一次最多 500 个 EPC。",
        requestBody: jsonBody(InboundScanReq),
        responses: { "200": jsonRes("OK", InboundScanRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/stocktake/open": {
      post: {
        tags: ["盘点"],
        summary: "打开盘点单",
        description: "同一库位同时只能有一个 scanning 盘点单。已存在会直接返回 reused: true。",
        requestBody: jsonBody(StocktakeOpenReq),
        responses: { "200": jsonRes("OK", StocktakeOpenRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/stocktake/scan": {
      post: {
        tags: ["盘点"],
        summary: "上传盘点扫描",
        description: "需员工会话且有设备库位权限、盘点单 scanning。按 (stocktake_id, epc) 去重；accepted 只计本次 EPC 中已持久化且关联有效 SKU 的行，旧空 SKU 记录在 EPC 已绑定后补关联；未关联 EPC 列入 unknown。",
        requestBody: jsonBody(StocktakeScanReq),
        responses: { "200": jsonRes("OK", StocktakeScanRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/stocktake/submit": {
      post: {
        tags: ["盘点"],
        summary: "提交盘点单",
        description: "聚合所有扫描，生成差异行，状态变 submitted。等待总部审核后才会修正库存。",
        requestBody: jsonBody(StocktakeSubmitReq),
        responses: { "200": jsonRes("OK", StocktakeSubmitRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/custom-transfers": {
      post: {
        tags: ["调拨"],
        summary: "自定义商品调拨、照片上传及签收",
        description: "必须携带 X-Device-Token 与员工 X-Session-Token。action=list/products/detail/create/upload/receive。仅 super_admin/hq_operator 可发起；收货需目标库位授权。create 必须持久保存 client_op_id 与原载荷以安全重试，整件扣源库存转为在途；receive 至少一张本单据本账号上传凭证，源有赞库存未清零返回 409 source_sync_pending，签收成功才加目标库存。upload 为不带 data 前缀的 JPEG/PNG base64，最多 5MB，返回 photo.id；签收仅引用 ID。已签收重复调用不加库存。旧 RFID 接口不能操作这些单据。",
        requestBody: jsonBody(CustomTransferRequest),
        responses: { "200": jsonRes("OK", CustomTransferResponseSchema), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/transfer/ship-scan": {
      post: {
        tags: ["调拨"],
        summary: "发出方扫描",
        description: "设备 location 必须 = transfer.from_location。",
        requestBody: jsonBody(TransferScanReq),
        responses: { "200": jsonRes("OK", TransferScanRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/transfer/ship-confirm": {
      post: {
        tags: ["调拨"],
        summary: "发出方确认",
        description:
          "校验每个 SKU 已扫数量 = 计划数量。成功后扣减发货方库存，EPC 状态变 in_transit，调拨单变 in_transit。",
        requestBody: jsonBody(TransferConfirmReq),
        responses: { "200": jsonRes("OK", TransferShipConfirmRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/transfer/receive-scan": {
      post: {
        tags: ["调拨"],
        summary: "收货方扫描",
        description: "设备 location 必须 = transfer.to_location。",
        requestBody: jsonBody(TransferScanReq),
        responses: { "200": jsonRes("OK", TransferScanRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/transfer/receive-confirm": {
      post: {
        tags: ["调拨"],
        summary: "收货方确认",
        description:
          "校验发出方扫的所有 EPC 都在收货扫描里。成功后增加收货方库存，EPC 状态变 in_stock 且 current_location_id 变更，调拨单变 received。",
        requestBody: jsonBody(TransferConfirmReq),
        responses: { "200": jsonRes("OK", TransferReceiveConfirmRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/auth/bootstrap": {
      post: {
        tags: ["账号"],
        summary: "APP 自助引导：登录即拿 device_token + access_token（v1.3）",
        description:
          "**不需要 X-Device-Token**。APP 首装时生成稳定 `install_id` 持久化，然后用 ERP 邮箱/手机号 + 密码调本接口。服务端按 (owner_user_id, install_id) upsert 设备，自动颁发 device_token；首登设备的 `default_location_id` 为 null，APP 再调 `/location/switch` 让用户选库位。",
        security: [],
        requestBody: jsonBody(BootstrapReq),
        responses: { "200": jsonRes("OK", BootstrapRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/auth/login": {
      post: {
        tags: ["账号"],

        summary: "操作员登录（旧：需要后台预创建设备 + X-Device-Token）",
        description:
          "保留兼容。新接入请用 `/auth/bootstrap`，一次登录即可同时拿 device_token + access_token，无需后台手动建设备。",
        requestBody: jsonBody(LoginReq),
        responses: { "200": jsonRes("OK", LoginRes), ...ERROR_RESPONSES },
      },
    },

    "/api/public/handheld/locations": {
      get: {
        tags: ["账号"],
        summary: "列出所有 active 库位",
        responses: { "200": jsonRes("OK", LocationsRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/location/switch": {
      post: {
        tags: ["账号"],
        summary: "切换当前设备绑定的库位",
        description: "更新 `inv_handheld_devices.default_location_id`。",
        requestBody: jsonBody(LocationSwitchReq),
        responses: { "200": jsonRes("OK", LocationSwitchRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/items/{id}/content": {
      post: {
        tags: ["商品"], summary: "独立图文详情：读取、保存草稿、发布或生成 AI 预览",
        description: "需要员工会话和当前库位商品编辑权限。AI 生成不自动保存；save 通过 expected_version 防覆盖，通过 client_op_id 幂等。简介与库存不变。",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        requestBody: jsonBody(ProductContentRequest),
        responses: { "200": jsonRes("OK", z.object({ ok: z.literal(true), data: z.object({
          version: z.number().int(),
          draft_blocks: z.array(z.object({ id: z.string(), type: z.enum(["heading", "paragraph", "facts", "image"]),
            text: z.string().optional(), storage_path: z.string().optional(), caption: z.string().optional(), read_url: z.string().nullable().optional() })),
          published_blocks: z.array(z.object({ id: z.string(), type: z.enum(["heading", "paragraph", "facts", "image"]),
            text: z.string().optional(), storage_path: z.string().optional(), caption: z.string().optional(), read_url: z.string().nullable().optional() })),
          blocks: z.array(z.object({ id: z.string(), type: z.enum(["heading", "paragraph", "facts", "image"]),
            text: z.string().optional(), storage_path: z.string().optional(), caption: z.string().optional(), read_url: z.string().nullable().optional() })).optional(),
        }) })), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/ai/recognize-title": {
      post: {
        tags: ["AI"], summary: "主图快速标题（完整识别并行运行）",
        requestBody: jsonBody(AiTitleReq),
        responses: { "200": jsonRes("OK", AiTitleRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/ai/recognize-item": {
      post: {
        tags: ["AI"],
        summary: "拍照识别商品 → 结构化字段",
        description:
          "多模态识别。手持端默认 Gemini Flash。返回分类、品牌候选、IP、标签、价签简介和年代；品牌模糊匹配需人工确认，无依据的年代为 null。",
        requestBody: jsonBody(AiRecognizeReq),
        responses: { "200": jsonRes("OK", AiRecognizeRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/ai/prepare-listing-image": {
      post: {
        tags: ["AI"],
        summary: "原图 → 上架主图",
        description:
          "默认模型 `google/gemini-3.1-flash-image`（Nano Banana 2）。只做角度/裁切/底色/光线修正，不改商品本体。生成后写入 `sku-listing` 私桶并返回 7 天 signed URL。",
        requestBody: jsonBody(AiListingImageReq),
        responses: { "200": jsonRes("OK", AiListingImageRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/items/upload-image": {
      post: {
        tags: ["图片"],
        summary: "申请图片直传 signed URL",
        description:
          "APP 先调本接口拿到 `upload_url` + `headers`，再用 `PUT` 直接把图片传到 Storage，避免大图穿过 ERP。`read_url` 上传前永远是 null（Storage 的 createSignedUrl 要求对象已存在），上传完成后调 POST /items/sign-read-url 拿 7 天 signed GET URL。",
        requestBody: jsonBody(UploadImageReq),
        responses: { "200": jsonRes("OK", UploadImageRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/items/sign-read-url": {
      post: {
        tags: ["图片"],
        summary: "为已上传对象签发 read URL",
        description: "在 /items/upload-image 直传成功后调用，返回 signed GET URL（默认 7 天）。",
        requestBody: jsonBody(SignReadUrlReq),
        responses: { "200": jsonRes("OK", SignReadUrlRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/items/smart-create": {
      post: {
        tags: ["商品"],
        summary: "智能上架（建 SKU + 入库存 + 绑 EPC + 入有赞队列）",
        description:
          "如果已经存在 (category, price_tier, name) 完全相同的 SKU，会复用并 +1；否则新建。`epcs` 可选，传了就一并绑定到这个 SKU。`auto_push_youzan` 默认 false；true 时会把商品发布到所选门店库位绑定的有赞分店，并登记库存同步任务。仓库库位不会自动发布到任意门店。返回的 `label` 字段供 APP 自渲染打印。",
        requestBody: jsonBody(SmartCreateReq),
        responses: { "200": jsonRes("OK", SmartCreateRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/content/generate-from-sku": {
      post: {
        tags: ["AI"],
        summary: "为自定义唯一件商品生成达人文案并挂到发现",
        description:
          "读取该 SKU 的识别结果、详情与多图，调用 Lovable AI Gateway 生成 1 篇文章，写入 `editorial_contents` 并建立 `editorial_content_relations`(entity_type=product)。幂等：同一 SKU 只生成一篇，重复调用返回 reused=true。standard / 无限库存商品会被拒绝。",
        requestBody: jsonBody(ContentGenerateReq),
        responses: { "200": jsonRes("OK", ContentGenerateRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/items/{id}/sync-status": {
      get: {
        tags: ["商品"],
        summary: "查 SKU 在各有赞店铺的同步状态",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        responses: { "200": jsonRes("OK", SyncStatusRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/items/{id}/sync-youzan": {
      post: {
        tags: ["商品"],
        summary: "重试把现有自定义商品发布到有赞门店",
        description:
          "只重试现有 SKU 的有赞建品与库存入队，不新建 ERP 商品、不增加库存。总部设备通过 location_id 指定目标门店；仓库库位不能直接发布到有赞。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        requestBody: jsonBody(SyncYouzanReq),
        responses: { "200": jsonRes("OK", SyncYouzanRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/rfid/{epc}": {
      get: {
        tags: ["RFID"],
        summary: "按 EPC 查 SKU + 当前库位（等价 sku/by-epc，URL 风格不同）",
        requestParams: { path: z.object({ epc: z.string() }) },
        responses: { "200": jsonRes("OK", SkuByEpcRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/rfid/bind-item": {
      post: {
        tags: ["RFID"],
        summary: "把单个 EPC 绑到指定 SKU 并入库 +1",
        description:
          "用于「待认领 EPC」现场认领，或新打的标签直接绑到已有 SKU。会同时从 `inv_unclaimed_epcs` 移除。",
        requestBody: jsonBody(RfidBindReq),
        responses: { "200": jsonRes("OK", RfidBindRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/rfid/transfer-location": {
      post: {
        tags: ["RFID"],
        summary: "把单个 EPC 直接换库位（现场纠错）",
        description:
          "对应「这件东西被人挪到别的库位但没走调拨单」的情况。生成成对的 -1 / +1 movement。批量调拨请用 `transfer/*` 系列。",
        requestBody: jsonBody(RfidTransferReq),
        responses: { "200": jsonRes("OK", RfidTransferRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/rfid/stock-in": {
      post: {
        tags: ["RFID"],
        summary: "裸 EPC 入库到待认领队列",
        description:
          "扫到一批未绑定 SKU 的标签时调用。已绑定的 EPC 会在 `already_bound` 里返回，APP 应改走 inbound/scan 或 transfer-location。",
        requestBody: jsonBody(RfidStockInReq),
        responses: { "200": jsonRes("OK", RfidStockInRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/auth/refresh": {
      post: {
        tags: ["账号"],
        summary: "用 refresh_token 换新的 access_token",
        description: "access_token 有效期 2 小时；refresh_token 由 Supabase 维护。",
        requestBody: jsonBody(AuthRefreshReq),
        responses: { "200": jsonRes("OK", AuthRefreshRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/auth/me": {
      get: {
        tags: ["账号"],
        summary: "当前设备 + 操作员上下文",
        description: "未带 X-Session-Token 时 user=null，APP 可以提示重新登录。",
        responses: { "200": jsonRes("OK", AuthMeRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/auth/logout": {
      post: {
        tags: ["账号"],
        summary: "登出当前操作员（吊销 session）",
        responses: { "200": jsonRes("OK", AuthPingRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/items/{id}": {
      get: {
        tags: ["商品"],
        summary: "SKU 详情（含 barcode / condition_grade / 多库位库存）",
        description:
          "必须携带员工会话。scope/location_id 与商品列表一致；scope=all 仅限总部角色。capabilities_only=1 时只返回 id/scope/can_edit/can_delete，不查询图片签名和详情元数据，客户端可并行加载。普通详情返回库存、品牌、IP、年代、图片及权限。权限能力不代表没有未完成业务，删除时服务器再次校验。",
        requestParams: {
          path: z.object({ id: z.string().uuid() }),
          query: z.object({
            scope: ProductsQuery.shape.scope,
            location_id: ProductsQuery.shape.location_id,
            capabilities_only: z.enum(["0", "1"]).optional(),
          }),
        },
        responses: { "200": jsonRes("OK", z.union([SkuDetailRes, ItemCapabilitiesRes])), ...ERROR_RESPONSES },
      },
      patch: {
        tags: ["商品"],
        summary: "修改商品（名称/价格/描述/成色/图片）",
        description:
          "需设备+员工会话。可改 name / price_tier（元，>0，最多两位小数）/ description（→notes）/ condition_grade（→grade）/ image_paths（有序稳定路径，第一张为主图，[] 清空，省略不改；新图须为本设备完成的 sku-raw 或 sku-listing 上传，不能传签名 URL）。条码、库存不可改。总部可改；store_manager 仅限自己库位且商品在该库位；其他角色 403。standard 403 standard_readonly。expected_updated_at 不一致 409 version_conflict；同 client_op_id 同载荷重放，不同载荷 409 client_op_id_conflict。图片同步到商城当前展示，不删除存储对象、不改订单快照。改名/改价写入有赞 outbox；图片不进入该 outbox。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        requestBody: { content: { "application/json": { schema: ItemPatchReq } } },
        responses: { "200": jsonRes("OK", ItemPatchRes), ...ERROR_RESPONSES },
      },
      delete: {
        tags: ["商品"],
        summary: "删除商品并清退库存（仅总部管理员）",
        description:
          "需 confirm:true、location_id、client_op_id。super_admin/hq_operator 可删除有库存或零库存商品：归档 SKU/商城展示，按库位清退库存并保留审计流水，关联有赞门店异步清零下架。不会物理删除历史订单或图片。未完成订单、预留、调拨或活动组包引用返回 409 delete_blocked 和中文原因。同 client_op_id 重试返回原结果，不重复清退库存。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        requestBody: { content: { "application/json": { schema: ItemDeleteReq } } },
        responses: { "200": jsonRes("OK", ItemDeleteRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/items/{id}/set-status": {
      post: {
        tags: ["商品"],
        summary: "上架 / 下架商品（对齐有赞 is_display）",
        description:
          "设置 inv_skus.is_display；true=上架（销售中或已售罄由库存派生），false=下架（仓库中）。同时入队 youzan_stock_sync_queue.push_is_display 供有赞侧上/下架。权限：super_admin | hq_operator | shop_manager。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        requestBody: jsonBody(SetListingStatusReq),
        responses: { "200": jsonRes("OK", SetListingStatusRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/items/{id}/restock": {
      post: {
        tags: ["商品"],
        summary: "已售罄补货 + 打印标签",
        description:
          "对已售罄商品的到货补录：写入库存流水（ref_type=handheld_restock），并可选生成 inv_label_batches 打印批次；APP 收到 label_batch 后调本地打印驱动，按 print_payload × qty 打印。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        requestBody: jsonBody(RestockReq),
        responses: { "200": jsonRes("OK", RestockRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/items/{id}/attach-images": {
      post: {
        tags: ["图片"],
        summary: "给已有 SKU 追加图片（不改库存）",
        description:
          "历史无图商品补图用。APP 上传图片后把 image_storage_paths 传进来；服务端追加到 inv_skus.image_paths、去重并返回签好的 read URL。不会 +1 库存。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        requestBody: jsonBody(AttachImagesReq),
        responses: { "200": jsonRes("OK", AttachImagesRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/rfid/batch-stock-in": {
      post: {
        tags: ["RFID"],
        summary: "批量裸 EPC 入库（v1.2 离线幂等）",
        description:
          "APP 离线时把多次扫描攒成一批补交；每条 op 必须带 `client_op_id`，服务端按 (device, client_op_id) 回放，永远幂等。每条结果都会带 `replayed: bool`。",
        requestBody: jsonBody(RfidBatchStockInReq),
        responses: { "200": jsonRes("OK", RfidBatchStockInRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/notifications/since": {
      get: {
        tags: ["通知"],
        summary: "拉取自 `ts` 之后的通知（v1.2 轮询模式）",
        description:
          "推荐 APP 每 30s 轮询一次；首次不传 `ts`，之后用上次响应的 `server_ts`。只下发给本设备 / 本库位 / 全局的事件。",
        requestParams: { query: NotificationsSinceQuery },
        responses: { "200": jsonRes("OK", NotificationsSinceRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/work-items": {
      get: {
        tags:["通知"],summary:"全部待处理事项（已读不等于处理）",
        description:"设备token+员工session+门店权限。完整counts独立于分页；会话待回复+测量去重，语音事件不重复计待办。支持客服、测量、履约/自提、调拨、盘点、售后、同步失败。401缺认证，403门店越权，400非法游标，500读取失败。",
        requestParams:{query:workItemsInput},
        responses:{"200":jsonRes("OK",z.object({ok:z.literal(true),data:z.object({items:z.array(z.object({id:z.string().uuid(),type:z.string(),title:z.string(),description:z.string(),meta:z.string().nullable(),urgency:z.enum(["normal","urgent"]).optional(),action:z.string(),target_id:z.string().uuid(),sku_id:z.string().uuid().nullable().optional(),conversation_id:z.string().uuid().nullable().optional(),image_url:z.string().nullable().optional()})),next_cursor:z.string().nullable(),counts:UnreadCountsData})})),...ERROR_RESPONSES},
      },
    },
    "/api/public/handheld/notifications/unread-counts": {
      get: {
        tags: ["通知"],
        summary: "未读角标数字（全量数据库计数）",
        description:
          "需要设备 token + 员工 session。query `location_id` 可选，必须在账号授权门店内（格式错 400 validation_error，越权 403 location_forbidden）；不传时为账号全部授权门店，总部另含无门店通用咨询。" +
          "data:{customers,internal,orders,system,total} 均为非负整数，total=四类之和。customers=该店全部客服会话中晚于本人 support participant last_read_at 的顾客消息数（打开会话 GET 即自然更新）。" +
          "其余三类=本人可见且未读的 inv_handheld_notifications；kind 先 lowercase 并把 . - 转为 _，按精确或 `前缀_` 分类：customer/conversation/support/inquiry→不计（避免与 customers 重复）；" +
          "order/refund/fulfillment/shipment/shortage/pickup→orders；internal/announcement/transfer/stocktake→internal；其余→system。单条 POST notifications/{id}/read 只减对应类别。" +
          "计数结果不满足契约时返回 500 code=unread_counts_contract_error，不会以 0 代替。",
        requestParams: { query: z.object({ location_id: z.string().uuid().optional() }) },
        responses: {
          "200": jsonRes("OK", z.object({ ok: z.literal(true), data: UnreadCountsData.extend({pending_counts:UnreadCountsData}) })),
          ...ERROR_RESPONSES,
        },
      },
    },
    "/api/public/handheld/notifications/{id}/read": {
      post: {
        tags: ["通知"],
        summary: "标记单条消息已读（v1.11，按人持久化、幂等）",
        description:
          "需要设备 token + 员工 session。只对当前员工、且该消息在其可见范围内时生效；重复调用返回同一 `read_at`。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/support/conversations": {
      get: {
        tags: ["客服"],
        summary: "客服会话列表（v1.16）",
        description:
          "门店员工按授权库位、总部客服可见全部会话；协作者可写内部备注，对外回复仅限当前主接待人。返回 data.items 与 next_cursor；服务端先按 queue 和授权范围筛选，再分页。HQ 不传 location_id 表示全部授权门店，传入按该门店过滤；门店员工不传时仍限制在授权库位，传非授权门店返回 403 forbidden_location。items[] 增加 needs_reply:boolean,pending_measurement_count:integer,pending_action:boolean；items[] 含 unread_count（顾客消息晚于本人 last_read_at 的精确数）、last_customer_message_at:string|null（前台通知去重）、customer_avatar_url、location_id、updated_at。",
        parameters: [
          {
            name: "location_id",
            in: "query",
            required: false,
            schema: { type: "string", format: "uuid" },
          },
          { name: "status", in: "query", required: false, schema: { type: "string" } },
          { name: "queue", in: "query", required: false, schema: { type: "string", enum: ["unclaimed", "mine", "escalated", "closed", "all"] } },
          { name: "limit", in: "query", required: false, schema: { type: "integer" } },
          { name: "cursor", in: "query", required: false, schema: { type: "string" } },
          {
            name: "q",
            in: "query",
            required: false,
            description: "搜索词，最多 80 字（超长 400 invalid_query）；客户昵称、4 位以上数字匹配手机号、商品标题/编码、订单号；在数据库分页前按授权门店过滤。",
            schema: { type: "string", maxLength: 80 },
          },
        ],
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/support/conversations/{id}/assignment": {
      post: {
        tags: ["客服"],
        summary: "领取、总部接管、关闭或重新打开会话",
        description: "需要设备与员工身份，授权库位由服务器校验。takeover 仅总部可用；领取和状态变更使用 assignment_version 防止并发覆盖，版本冲突返回 409。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        requestBody: jsonBody(z.object({
          action: z.enum(["claim", "takeover", "close", "reopen"]),
          assignment_version: z.number().int().min(0),
          location_id: z.string().uuid().optional().describe("可选；提供时必须等于会话门店（HQ 也不例外），否则 403 location_mismatch，写入前拒绝"),
        })),
        responses: { ...ERROR_RESPONSES, "200": jsonRes("OK", AnyOkRes), "409": jsonRes("会话状态或版本冲突", ErrorResponse) },
      },
    },
    "/api/public/handheld/support/conversations/{id}": {
      get: {
        tags: ["客服"],
        summary: "会话详情与消息（v1.11）",
        description: "员工可见 internal:true 的内部备注；顾客端接口永不下发内部备注。消息保留旧body文本，新增可空measurement_card:{task_id,sku_id,listing_id,product_name,image_url,status:pending|claimed|completed|cancelled,measurement_revision,measurement?:{height_cm,width_cm,depth_cm,diameter_cm}}，授权后动态投影当前尺寸/状态并签安全预览；系统完成卡不清普通问题waiting。新增 sender_avatar_url:string|null、sender_role:customer|store_staff|hq_agent|system、sender_location_name:string|null。按历史发言者而非当前主接待人解析；头像仅安全公开 HTTPS，缺图/私桶路径返回 null。conversation 含 customer_avatar_url:string|null、last_customer_message_at:string|null。\n\n分页：不传 limit/before/after 返回最近 500 条（旧客户端兼容）；limit 1–100（带游标默认 50）；before 与 after 互斥（400 cursor_conflict）；游标 \"<created_at>|<uuid>\"。响应 messages 永远正序，并含 has_more（还有更早）、has_newer（after 模式还有更新）、older_cursor、latest_cursor。before 模式 latest_cursor 为 null，不得覆盖增量水位；after 无结果时 latest_cursor 回传请求游标。员工消息含 is_mine（是否当前登录员工发送），顾客端不返回。location_id 不等于会话门店返回 403 location_mismatch。响应头带 X-Request-Id 与 Server-Timing（auth/summary/messages/total，距请求开始毫秒）。",
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } },
          { name: "location_id", in: "query", required: false, description: "可选；必须等于会话门店，否则 403 location_mismatch", schema: { type: "string", format: "uuid" } },
          { name: "limit", in: "query", required: false, description: "1–100；不传且无游标时默认 500", schema: { type: "integer", minimum: 1, maximum: 100 } },
          { name: "before", in: "query", required: false, description: "与 after 互斥；取更早消息", schema: { type: "string" } },
          { name: "after", in: "query", required: false, description: "与 before 互斥；取更新消息，配合 has_newer 排空", schema: { type: "string" } },
        ],
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
      post: {
        tags: ["客服"],
        summary: "发送客服消息（v1.11）",
        description:
          "body: {body,internal,client_op_id,assignment_version?,location_id?}。location_id 可选，提供时必须等于会话门店，否则 403 location_mismatch 且不写入。对外必须已领取且带 assignment_version；微信渠道未接通返回409 channel_not_connected。data.message 与 GET 相同，包含 sender_avatar_url、sender_role、sender_location_name；同 op 不同载荷返回 client_op_id_conflict。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/store/daily-summary": {
      get: {
        tags: ["门店经营"],
        summary: "门店当日目标 / 实绩 / 差额（v1.15 新增）",
        description:
          "日期为 Asia/Shanghai 自然日，默认今天，可传 `date=yyyy-mm-dd`、`location_id`。金额一律整数分。返回 `target_fen`、`achieved_fen`、`gap_fen`、`progress_pct`，以及 `youzan`（`performance_fen` = 已付款毛额 - 运费）与 `offline`（线下补录）两部分明细。\n\n口径警告：有赞侧无退款数据源，且订单同步可能滞后，因此 `completeness.complete=false` 时 **不得** 把 `achieved_fen` 当作净销售展示；`completeness.reasons` 可能包含 `youzan_sync_stale`、`youzan_never_synced`、`refund_data_unavailable`、`location_not_bound_to_youzan_shop`。已付款判定不是白名单 `TRADE_SUCCESS`，而是「有 pay_time 且状态不在未付款/已关闭集合」，避免漏掉待发货订单。\n\n权限：普通员工固定为设备当前绑定库位；传入其它 `location_id` 需要 `X-Session-Token` 且对该库位有授权，否则 403 `location_forbidden`。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/store/offline-sales": {
      get: {
        tags: ["门店经营"],
        summary: "线下补录列表（v1.15 新增）",
        description:
          "参数 `location_id`、`date_from`、`date_to`（默认今天）、`limit`(≤200)、`offset`、`include_voided`。返回 `{items,total,limit,offset}`，默认只含 `status=active`。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
      post: {
        tags: ["门店经营"],
        summary: "新增线下补录（v1.15 新增）",
        description:
          "仅用于 **未进入有赞** 的现金 / 刷卡 / 微信等收款。必须带 `X-Session-Token`。请求体：`business_date`(yyyy-mm-dd)、`channel`(cash|pos_card|wechat_qr|alipay_qr|bank_transfer|other)、`amount_fen`(非零整数分)、`order_count`、`evidence_type`(pos_receipt|payment_screenshot|bank_slip|handwritten_slip|manual_declaration)、`evidence_ref`/`evidence_url`（除 manual_declaration 外必填其一）、`youzan_exclusion_basis`(device_not_youzan|operator_declared|reconciled_against_youzan|unverified)、`youzan_excluded_tids`、`note`、`client_op_id`(必填，幂等)。\n\n重复提交同一 `client_op_id` 返回原记录并置 `replayed=true`，同时写一条 `replay_idempotent` 审计。注意：渠道枚举本身不能证明与有赞不重复，重复排除由 `evidence_*` 与 `youzan_exclusion_basis` 承担，`unverified` 属于低可信来源，对账时应单独复核。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/fulfillments": {
      get: {
        tags: ["履约"],
        summary: "履约任务列表（v1.12 新增分页契约）",
        description:
          "默认仍返回旧版数组。`?format=items` 返回 `{items,total,page,page_size,scope}`，支持 `page`、`page_size`、`q`(履约单号/订单号/商品标题/条码)、`status`(all|pending_customer|allocated|picking|picked|handover_ready|handed_over|cancelled)。`scope=all` 仅 HQ 角色可用，其余固定为设备当前授权库位，禁止跨店。筛选、计数、分页全部在数据库函数 `handheld_search_fulfillment_ids` 内完成，`total` 为过滤后全量精确计数。契约差异：fulfillments 表本身没有 `cancelled` 状态，`status=cancelled` 返回父订单已取消/关闭的子单，并置 `order_cancelled=true`、`actionable=false`（客户端必须禁用一切操作）。`pending_customer` 由待客户确认的缺货记录推导，行内另有 `has_pending_customer`。v1.13 新增 `location_id` 参数：普通员工只能传设备当前授权库位（否则 403 `location_forbidden`），HQ 传入需对该库位有授权，返回 `scope=location:<id>`；HQ `scope=all` 且未传 `location_id` 时返回 `scope=all`。`items[].location_label` 表示货架/储位，当前库位表没有货架字段，因此恒为 null，不会用库位名或 SKU 码冒充货架；库位名单独在 `location_name`。`format=items` 响应同时回传 `location_id`（`scope=all` 时为 null）。v1.17 起旧版数组契约也走同一套 scope 鉴权，不再无条件按设备库位返回。图片优先返回 `inv_skus.image_paths` 的新签名 URL，签名快照可能过期时回退到当前图。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/orders": {
      get: {
        tags: ["订单"],
        summary: "父订单只读列表（v1.12，仅 HQ）",
        description:
          "需要 X-Device-Token + 有效员工 session，且角色为 super_admin / hq_operator，否则 403 `hq_required`。query: `q`(订单号/商品标题/商品条码)、`status`(all|pending|unpaid|after_sales|shipped|completed|cancelled)、`page`、`page_size`(默认 20，上限 100)、`location_id`(可选，需授权)。筛选、计数、分页在数据库函数 `handheld_search_order_ids` 内完成，`total` 为过滤后全量精确计数。状态派生与筛选使用同一套规则：只有全部子单都已交接才是 `shipped`；部分交接仍归入 `pending`，并返回 `partially_handed_over=true`、`status_label=部分履约`（保证不漏备货）；退款/售后优先于完成态。行内附 `fulfillment_count`、`handed_over_count`。金额单位元，`paid_amount` 仅已支付订单返回真实实付，未支付为 0。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/orders/{id}": {
      get: {
        tags: ["订单"],
        summary: "父订单只读详情（v1.12，仅 HQ）",
        description:
          "在列表字段基础上追加 `workflow_version`、`capabilities`(can_write / can_operate_fulfillment / supports_fulfillment_cancel=false)、`recipient_name`(脱敏)、`recipient_phone`(脱敏)、`address_summary`、`customer_note`、`delivery_method`，`fulfillments[].items[]` 含行级明细。`capabilities.can_write` 表示当前 HQ 账号具备跨店写授权；订单取消时为 false。详情还会读取售后记录，存在未终结售后时状态优先为 `after_sales`。",

        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/fulfillments/{id}": {
      get: {
        tags: ["履约"],
        summary: "履约子单详情（v1.13 原生契约）",
        description:
          "响应新增：`workflow_version`=**数字 1**（不是字符串）、`scope`、`can_write`(服务端真实判定，非 UI 声明) 与 `write_blocked_reason`、`can_complete_pick`(服务端真实判定) 与 `complete_pick_blocked_reasons`(order_cancelled | shortage_pending_customer | refund_pending | lines_unpicked | status_<状态>)、`unpicked_line_count`、`pending_customer_count`、`refund_pending_count`、`waybill_available`=false（未接入真实快递商户，恒 false）。`items[]` 每行附 `shortage_status` 与 `shortage_refund_state`。权限：普通员工严格限设备当前绑定库位；HQ 按目标子单 `location_id` 授权，不依赖 HQ 设备绑定库位；父订单 cancelled/closed 时 `can_write=false`（读仍可）。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/fulfillments/resolve": {
      get: {
        tags: ["履约"],
        summary: "扫码解析履约单（v1.11）",
        description:
          "`?code=` 只接受 `boomer-erp:fulfillment:<UUID>` 或真实履约单号，任意 URL 一律 404，禁止扫码跳转外部地址。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/fulfillments/{id}/pick-scan": {
      post: {
        tags: ["履约"],
        summary: "逐行扫码拣货（v1.13 授权收敛）",
        description:
          "body: `{ code, client_op_id, fulfillment_item_id? }`。按目标子单 `location_id` 授权：普通员工必须是设备当前绑定库位，HQ 只需对该库位有授权；父订单 cancelled/closed 返回 409 `order_cancelled`。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/fulfillments/{id}/pick-complete": {
      post: {
        tags: ["履约"],
        summary: "完成拣货（v1.13 服务端真实判定）",
        description:
          "先做与详情同一套 `can_complete_pick` 判定，不通过返回 409 `pick_blocked` 与 `blocked_reasons`（order_cancelled / shortage_pending_customer / refund_pending / lines_unpicked / status_<状态>），通过后才调用数据库 RPC。授权规则同 pick-scan。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/fulfillments/{id}/ticket": {
      get: {
        tags: ["履约"],
        summary: "拣货小票内容（v1.11）",
        description:
          "仅已付款订单可出票；返回订单二维码内容、商品标题/条码/数量/单价/库位与 `scope`。v1.13：按目标子单 `location_id` 授权（HQ 不依赖设备绑定库位），父订单 cancelled/closed 返回 409 `order_cancelled`。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/fulfillments/{id}/shortage": {
      post: {
        tags: ["履约"],
        summary: "缺货申报（v1.11）",
        description:
          "body: `{ fulfillment_item_id, quantity, reason, client_op_id }`。建立异常 + 待顾客确认记录，`refund_state=refund_pending`；未获顾客确认前完成拣货会被服务端拒绝（409 `pick_blocked`，含 `blocked_reasons`）。v1.13：按目标子单 `location_id` 授权，父订单 cancelled/closed 返回 409 `order_cancelled`。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/fulfillments/{id}/waybill": {
      get: {
        tags: ["履约"],
        summary: "面单能力状态（v1.11）",
        description:
          "未配置快递商户时返回 `carrier_not_configured`，不会返回任何伪造运单号；响应恒含 `waybill_available:false`。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
      post: {
        tags: ["履约"],
        summary: "申请面单（v1.11，未接入 provider）",
        description:
          "当前返回 `carrier_not_configured` 或 `carrier_not_implemented`，均带 `waybill_available:false`；同样按目标子单库位授权且订单取消/关闭禁止写。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/fulfillments/{id}/manual-ship": {
      post: {
        tags: ["履约"],
        summary: "手工登记快递单号（v1.14，与 ERP 网页同一事务）",
        description:
          "需设备 token + 有效员工会话；子单必须属于设备当前绑定门店且员工有授权（总部也不能绕过本店绑定）。复用原 ManualShipBody 和八参数 commerce_manual_ship_fulfillment；本入口仅 provider=manual 且 carrier_label 必填。仅 shipping/express 整张门店子单已拣齐后登记，备货标签可选，不自动叫件；自提/闪送、顺丰自动叫件、已有预约或排队全部阻断，不覆盖预约信息。服务端缺货/退款事实读取失败返回 503，待确认缺货或退款未清算返回 409。lines 必须覆盖全部应发行（expected_qty 减数据库证据确认已清算缺货），不得用已拣数量当作已发数量扣除；明细不符/超量/不完整返回 422。任一校验失败不登记。相同 client_op_id + 相同完整内容由原 RPC 指纹校验安全重放（replayed:true）；相同编号不同内容 409 idempotency_conflict；新编号重复发货 409 already_shipped。成功直接返回 {ok:true,result:'shipped',fulfillment_id,tracking_no,replayed,shipment,message}，不再包 data。错误直接返回 {ok:false,result,message}；403 forbidden/location_forbidden，404 not_found，409 pickup_order/flash_order/automatic_courier/unsupported_method/lines_unpicked/shortage_blocked/refund_blocked/unpaid/cancelled/after_sale_blocked/invalid_status/already_shipped/idempotency_conflict，422 invalid_lines/qty_exceeded/lines_incomplete，503 service_unavailable。结果未知时用同一编号同内容重试。详情 GET 可读已发运记录，can_manual_ship 仅供界面显示，每次登记仍重验授权与事实。",
        requestBody: jsonBody(ManualShipBody),
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/fulfillments/{id}/flash-deliver": {
      post: {
        tags: ["履约"],
        summary: "同城闪送到付登记送达（v1.15，与 ERP 网页同一事务）",
        description:
          "仅 `fulfillment_method='flash'` 的子单：人工登记送达，**不需要也不接受快递单号**；配送费由顾客与门店客服约定后到付，系统不代收。授权/付款/售后/缺货/明细/幂等与 manual-ship 同一套数据库内校验：403 `forbidden`/`location_forbidden`；409 `not_flash_order`（非闪送单请用 manual-ship）/`unpaid`/`refund_blocked`/`cancelled`/`after_sale_blocked`/`invalid_status`/`already_shipped`/`idempotency_conflict`/`nothing_to_ship`/`shortage_blocked`；422 `invalid_lines`/`qty_exceeded`/`lines_incomplete`；400 `invalid_idempotency_key`/`invalid_note`。同 `client_op_id` 同内容重放 `replayed:true`。成功返回 `delivered` 与 `shipment`（provider=`flash`、service_code=`SHANSONG_COD`、tracking_no=null）。快递订单反过来：manual-ship 对闪送单返回 409 `flash_order`，禁止伪造快递单号。",
        requestBody: jsonBody(FlashDeliverBody),
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/pickup/redeem": {
      post: {
        tags: ["自提"],
        summary: "自提核销（扫码或4位码，v1.14）",
        description:
          "`input` 为 `BOOMER_PICKUP:<64位hex>` 二维码或 4 位数字码；库位取设备绑定，权限/状态/锁全部在数据库内校验。200 `redeemed`（重放 `replayed:true`）；400 `invalid_input`；403 `forbidden`/`wrong_location`；404 `not_found`；409 `already_redeemed`/`not_ready`/`refund_blocked`/`shortage_blocked`/`after_sale_blocked`/`cancelled`/`unpaid`/`fulfillment_mismatch`；429 `rate_limited`（4位码连续错误锁定，扫码不受限）；503 结果未知请用同一 `idempotency_key` 重试。",
        requestBody: jsonBody(PickupRedeemBody),
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/pickup/ready": {
      post: {
        tags: ["自提"],
        summary: "自提备货完成（v1.14）",
        description: "200 `ready`/`already_ready`；403 `forbidden`；404 `not_found`；409 `not_pickup`/`exception`/`refund_blocked`/`shortage_blocked`/`cancelled`/`unpaid`；503 可用同一 `idempotency_key` 重试。",
        requestBody: jsonBody(PickupReadyBody),
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/print-jobs/lease": {
      post: {
        tags: ["打印"],
        summary: "领取打印任务（v1.11）",
        description:
          "同门店多台设备互斥租约，避免重复打印；返回 `pick_ticket` 的完整小票内容。租约不等于已打印。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/print-jobs/{id}/ack": {
      post: {
        tags: ["打印"],
        summary: "打印回执（v1.11）",
        description: "`status: acked | failed | unknown`；未收到 acked 不得视为已物理打印。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/storefront/support/conversations": {
      get: {
        tags: ["商城"],
        summary: "顾客会话列表（v1.11）",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
      post: {
        tags: ["商城"],
        summary: "顾客发起/复用咨询会话（v1.11）",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/storefront/support/conversations/{id}": {
      get: {
        tags: ["商城"],
        summary: "顾客会话详情（v1.11，不含内部备注）",
        description: "仅所属客户授权后读取最近500条公开 sent 消息，has_more 表示更早历史。消息新增 sender_avatar_url:string|null、sender_role:customer|store_staff|hq_agent|system、sender_location_name:string|null；不返回员工ID、邮箱、认证metadata或私有签名地址。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
      post: {
        tags: ["商城"],
        summary: "顾客发送消息（v1.11）",
        description: "返回 data.message 与顾客 GET 同一字段契约，包含 sender_avatar_url、sender_role、sender_location_name；客户头像只取所属客户的安全公开 HTTPS URL。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/storefront/shortages": {
      get: {
        tags: ["商城"],
        summary: "顾客待确认缺货列表（v1.11）",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/storefront/shortages/{id}/respond": {
      post: {
        tags: ["商城"],
        summary: "顾客确认缺货（v1.11）",
        description:
          "`action: accept | cancel`，只能本人确认，员工不能代替；不会改动订单金额，也不会把退款标记为已完成。",
        responses: { "200": jsonRes("OK", AnyOkRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/diag/report": {
      post: {
        tags: ["诊断"],
        summary: "上报 APP 端 crash / 网络错误 / 设备状态（v1.2）",
        description: "请勿在 payload 里上传 token 原文；ERP 会按 device + user 关联审计。",
        requestBody: jsonBody(DiagReportReq),
        responses: { "200": jsonRes("OK", DiagReportRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/auth/otp/send": {
      post: {
        tags: ["账号"],
        summary: "发送手机验证码（v1.4）",
        description:
          "**公开接口**，不需要任何 token。同手机号 60 秒内最多 1 次、10 分钟内最多 5 次；单 IP 每小时最多 20 次。短信通道：腾讯云 SMS。",
        security: [],
        requestBody: jsonBody(OtpSendReq),
        responses: { "200": jsonRes("OK", OtpSendRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/auth/otp/verify": {
      post: {
        tags: ["账号"],
        summary: "验证验证码并登录（v1.4）",
        description:
          "**公开接口**，不需要任何 token。\n\n- **Web 模式**：只传 `phone` + `code`，返回 `{ session, user }`，前端用 `supabase.auth.setSession()` 落地。\n- **APP 模式**：额外带 `install_id` / `device_label` / `capabilities`，服务端 upsert 设备并返回 **完整 BootstrapRes**（device_token + access_token + session_token + refresh_token + device + user + locations），一步登录到位。\n\n用户必须已经被管理员添加到 ERP；本接口不会自动注册新账号。",
        security: [],
        requestBody: jsonBody(OtpVerifyReq),
        responses: {
          "200": jsonRes("Web 模式 OK", OtpVerifyWebRes),
          ...ERROR_RESPONSES,
        },
      },
    },
    "/api/public/handheld/label-templates": {
      get: {
        tags: ["标签模板"],
        summary: "列出所有打印模板（商品标签 + 销售小票，v1.5）",
        description:
          "返回全部模板 + 按 `print_type` 分别维护的默认模板 id（`default_template_ids.label` / `default_template_ids.receipt`）；`default_template_id` 为兼容字段，等同标签默认。`can_manage=true` 表示当前登录账号为总部权限，可增删改；非总部只读。可用 `print_type` 过滤（label / receipt）。小票模板宽度固定 58mm。",
        requestParams: {
          query: z.object({ print_type: z.enum(["label", "receipt"]).optional() }),
        },
        responses: { "200": jsonRes("OK", LabelTemplatesRes), ...ERROR_RESPONSES },
      },
      post: {
        tags: ["标签模板"],
        summary: "新建打印模板（HQ）",
        description:
          "仅总部权限（super_admin / hq_operator）可用。`print_type` 默认 label，可传 receipt 建小票模板（宽度强制 58mm）。传 `is_default:true` 只会取消 **同一 print_type** 下的其它默认模板，不影响另一种类型的默认。",
        requestBody: jsonBody(LabelTemplateCreateReq),
        responses: { "200": jsonRes("OK", LabelTemplateRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/label-templates/{id}": {
      put: {
        tags: ["标签模板"],
        summary: "编辑标签模板（HQ）",
        description: "仅传要改的字段；每次保存 version+1。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        requestBody: jsonBody(LabelTemplateUpdateReq),
        responses: { "200": jsonRes("OK", LabelTemplateRes), ...ERROR_RESPONSES },
      },
      delete: {
        tags: ["标签模板"],
        summary: "删除标签模板（HQ）",
        description: "如果删除的是默认模板，会自动把最近更新的一条晋升为默认。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        responses: { "200": jsonRes("OK", LabelTemplateDeleteRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/label-templates/{id}/set-default": {
      post: {
        tags: ["标签模板"],
        summary: "把某个模板设为默认（HQ）",
        description:
          "只会替换 **同一 print_type** 的默认模板：设置小票默认不会覆盖商品标签默认，反之亦然。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        responses: { "200": jsonRes("OK", LabelTemplateSetDefaultRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/parcels": {
      get: {
        tags: ["日本小包"],
        summary: "日本小包列表 · 支持商品/包裹两种维度（super_admin 独占，v1.7）",
        description:
          "只读。`bucket=pending` 返回三档进行中，`bucket=received` 返回两档已签收。`mode=item` 返回子商品扁平列表（含 landed_cny + piece_price），`mode=parcel` 返回聚合包裹卡片。前端搜索时应强制传 `mode=item`。非 super_admin 返回 403 `unauthorized_role`。",
        requestParams: { query: ParcelListQuery },
        responses: { "200": jsonRes("OK", ParcelListRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/parcels/counts": {
      get: {
        tags: ["日本小包"],
        summary: "包裹 Tab 徽标数字（v1.7）",
        description: "同一 super_admin 门槛。返回 pending / received 两个整数。",
        responses: { "200": jsonRes("OK", ParcelCountsRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/parcels/{id}": {
      get: {
        tags: ["日本小包"],
        summary: "包裹详情 + 拆包成本（v1.7）",
        description:
          "服务端已按重量分摊国际运费 + 关税，返回 items[].landed 里的到岸单价 / 拆包单件价 / 小计。APP 直接展示。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        responses: { "200": jsonRes("OK", ParcelDetailRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/parcels/items/{itemId}/pack-pieces": {
      post: {
        tags: ["日本小包"],
        summary: "保存拆包件数 & 单位（super_admin 独占，v1.7）",
        description:
          "写入 `japan_parcel_items.pack_pieces / pack_pieces_source / pack_unit_note`。传 `pack_pieces=0` 或 null 表示清空。返回该 item 最新的每小件价（CNY/JPY）。",
        requestParams: { path: z.object({ itemId: z.string().uuid() }) },
        requestBody: jsonBody(ParcelPackPiecesReq),
        responses: { "200": jsonRes("OK", ParcelPackPiecesRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/parcels/items/{itemId}/pack-pieces/estimate-title": {
      post: {
        tags: ["日本小包"],
        summary: "AI 标题分析整包件数（super_admin 独占，v1.7）",
        description:
          "服务端从 DB 读该 item 的中/日文标题，调 Lovable AI Gateway（gemini-2.5-flash）返回件数、置信度、推理、单位。命中 `rate_limited / ai_credits_exhausted` 时按 429/402 返回。",
        requestParams: { path: z.object({ itemId: z.string().uuid() }) },
        responses: { "200": jsonRes("OK", ParcelEstimateRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/handheld/parcels/items/{itemId}/pack-pieces/estimate-image": {
      post: {
        tags: ["日本小包"],
        summary: "AI 图片视觉识别整包件数（super_admin 独占，v1.7）",
        description:
          "服务端读 item 的 image_url，转为 1024px 缩略图后调 Lovable AI Gateway（gemini-2.5-flash）。无图片返回 422。",
        requestParams: { path: z.object({ itemId: z.string().uuid() }) },
        responses: { "200": jsonRes("OK", ParcelEstimateRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/pos/payments/micropay": {
      post: {
        tags: ["收银支付"],
        summary: "主扫：收银员扫客户微信/支付宝付款码",
        description:
          "服务端重算应收金额、校验班次与门店支付主体后调用支付机构。返回 status=user_paying 时表示客户正在输入密码，APP 需轮询 GET /api/public/pos/payments/{id}。门店未完成支付主体认证或服务端未配置密钥时返回 503 payment_not_configured。",
        requestBody: jsonBody(PosMicropayBody),
        responses: { "200": jsonRes("OK", PosPaymentAttemptRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/pos/payments/qr-order": {
      post: {
        tags: ["收银支付"],
        summary: "客扫：生成本单动态收款二维码",
        description: "只生成订单专属动态码（微信 Native / 支付宝 precreate），不使用门店静态码。",
        requestBody: jsonBody(PosQrOrderBody),
        responses: { "201": jsonRes("Created", PosPaymentAttemptRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/pos/payments/{id}": {
      get: {
        tags: ["收银支付"],
        summary: "查询支付流水（APP 轮询）",
        description: "未终态时会主动向支付机构查单；支付成功会返回 receipt 小票数据。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        responses: { "200": jsonRes("OK", PosPaymentAttemptRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/pos/payments/{id}/close": {
      post: {
        tags: ["收银支付"],
        summary: "关闭支付流水",
        description: "只允许关闭 pending / user_paying；关闭前会再查一次，避免误关已支付订单。",
        requestParams: { path: z.object({ id: z.string().uuid() }) },
        responses: { "200": jsonRes("OK", PosPaymentAttemptRes), ...ERROR_RESPONSES },
      },
    },
    "/api/public/pos/payments/callback/{provider}": {
      post: {
        tags: ["收银支付"],
        summary: "微信 / 支付宝异步回调",
        description:
          "支付机构服务器回调。严格验签 + 金额 + 商户校验后幂等完成销售。不对 APP 开放。",
        security: [],
        requestParams: { path: z.object({ provider: z.enum(["wechat", "alipay"]) }) },
        responses: { "200": jsonRes("OK", z.object({ code: z.string().optional() })) },
      },
    },
  },
};

let cached: ReturnType<typeof createDocument> | null = null;

export function buildHandheldOpenApi() {
  if (!cached) cached = createDocument(document);
  return cached;
}
