import { money } from '../utils/money';
export default function PriceBreakdown({ t }) {
  return (
    <dl className="breakdown">
      <div><dt>Total MRP</dt><dd>{money(t.mrp)}</dd></div>
      <div><dt>Discount on MRP</dt><dd className="green">−{money(t.productDiscount)}</dd></div>
      {t.couponDiscount > 0 && <div><dt>Coupon discount</dt><dd className="green">−{money(t.couponDiscount)}</dd></div>}
      <div><dt>Delivery fee</dt><dd>{t.delivery ? money(t.delivery) : <span className="green">Free</span>}</dd></div>
      <div className="total"><dt>Amount payable</dt><dd>{money(t.payable)}</dd></div>
    </dl>
  );
}
