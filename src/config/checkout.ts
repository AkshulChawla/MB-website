/**
 * Course checkout settings.
 *
 * Add coupon codes here when a discount is approved. Codes are matched
 * without regard to case. Leave the list empty until a real code exists.
 *
 * Payment is confirmed on WhatsApp, matching the rest of the public site.
 * Swap this for a payment-provider checkout when a gateway is connected.
 */

export const CHECKOUT_WHATSAPP_NUMBER = '919050969263'
export const CHECKOUT_WHATSAPP_DISPLAY = '+91-9050969263'

export type Coupon = {
  code: string
  label: string
  type: 'percent' | 'fixed'
  value: number
  active: boolean
}

export const COUPONS: Coupon[] = [
  // Add approved codes here, for example:
  // { code: 'STUDENT10', label: 'Student discount', type: 'percent', value: 10, active: true },
]

export function normalizeCouponCode(value: string) {
  return value.trim().toUpperCase()
}

export function findCoupon(value: string) {
  const code = normalizeCouponCode(value)
  if (!code) return undefined
  return COUPONS.find((coupon) => coupon.active && coupon.code === code)
}

export function couponDiscount(price: number, coupon: Coupon) {
  const raw = coupon.type === 'percent' ? Math.round((price * coupon.value) / 100) : coupon.value
  return Math.min(Math.max(raw, 0), price)
}

export function payableAmount(price: number, coupon?: Coupon) {
  if (!coupon) return price
  return price - couponDiscount(price, coupon)
}
