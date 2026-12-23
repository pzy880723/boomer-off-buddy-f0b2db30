/** 已拣不等于已发：整单手工登记数量不减 picked_qty。 */
export function manualShipLineQuantity(expected: number, declaredShortage: number): number {
  return Math.max(0, expected - declaredShortage);
}

/** 仅真实发运状态 + 真实运单可显示已发，不能用拣齐状态推定。 */
export function shippedLineQuantity(status: string, trackingNo: string | null, picked: number): number {
  return status === "handed_over" && !!trackingNo ? picked : 0;
}