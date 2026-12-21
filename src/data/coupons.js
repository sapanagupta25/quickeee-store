// type: 'flat' (value = ₹ off) | 'percent' (value = % off, capped at `cap`)
export const coupons = [
  { code: 'ORBIT10', title: '10% off, up to ₹150', desc: 'A small boost for your first few finds.', type: 'percent', value: 10, cap: 150, min: 499, expires: '2027-06-30' },
  { code: 'WELCOME200', title: 'Flat ₹200 off', desc: 'Welcome to the junkyard. Valid on any order above ₹799.', type: 'flat', value: 200, min: 799, expires: '2027-03-31' },
  { code: 'SPACE15', title: '15% off, up to ₹300', desc: 'Best for mid-sized hauls.', type: 'percent', value: 15, cap: 300, min: 1499, expires: '2027-03-31' },
  { code: 'STELLAR25', title: '25% off, up to ₹600', desc: 'For big spenders only.', type: 'percent', value: 25, cap: 600, min: 2999, expires: '2027-01-31' },
  { code: 'FLAT500', title: 'Flat ₹500 off', desc: 'Big bag, big savings.', type: 'flat', value: 500, min: 3999, expires: '2027-06-30' },
  { code: 'OLDMOON', title: 'Flat ₹100 off', desc: 'Last season’s offer.', type: 'flat', value: 100, min: 299, expires: '2026-01-31' },
];
export const findCoupon = (code) => coupons.find((c) => c.code === code.trim().toUpperCase());
