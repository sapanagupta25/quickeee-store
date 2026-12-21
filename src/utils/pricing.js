import { findCoupon } from '../data/coupons';
import { money, fmtDate } from './money';

export const FREE_ABOVE = 999;
export const DELIVERY_FEE = 49;
export const discountPct = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);

export function evaluateCoupon(c, subtotal, now = new Date()) {
  if (new Date(c.expires + 'T23:59:59') < now) return { ok: false, reason: `Expired on ${fmtDate(c.expires)}` };
  if (subtotal < c.min) return { ok: false, reason: `Add ${money(c.min - subtotal)} more to unlock` };
  const raw = c.type === 'flat' ? c.value : Math.min(Math.round((subtotal * c.value) / 100), c.cap);
  return { ok: true, discount: Math.min(raw, subtotal) };
}

// Single source of truth for every total shown in the app.
// Delivery is decided on the item subtotal (after MRP discount, before coupon).
export function computeTotals(lines, code) {
  const mrp = lines.reduce((s, l) => s + l.product.mrp * l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const productDiscount = mrp - subtotal;
  const coupon = code ? findCoupon(code) : null;
  const res = coupon ? evaluateCoupon(coupon, subtotal) : null;
  const couponDiscount = res?.ok ? res.discount : 0;
  const delivery = !lines.length || subtotal > FREE_ABOVE ? 0 : DELIVERY_FEE;
  return {
    mrp, subtotal, productDiscount, couponDiscount, delivery,
    couponIssue: res && !res.ok ? res.reason : null,
    toFree: lines.length && subtotal <= FREE_ABOVE ? FREE_ABOVE + 1 - subtotal : 0,
    payable: subtotal - couponDiscount + delivery,
    savings: productDiscount + couponDiscount,
  };
}
