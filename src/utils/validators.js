export const UPI_RE = /^[a-z0-9.\-_]{2,}@[a-z]{2,}$/i;
export const digits = (s) => s.replace(/\D/g, '');
export const groupCard = (s) => digits(s).slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
export const fmtExp = (s) => { const d = digits(s).slice(0, 4); return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d; };

export function cardBrand(n) {
  const d = digits(n);
  if (/^4/.test(d)) return 'Visa';
  if (/^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/.test(d)) return 'Mastercard';
  if (/^(60|65|81|82|508)/.test(d)) return 'RuPay';
  return '';
}
export function luhn(n) {
  let sum = 0, alt = false;
  for (let i = n.length - 1; i >= 0; i--) {
    let d = +n[i];
    if (alt) { d *= 2; if (d > 9) d -= 9; }
    sum += d; alt = !alt;
  }
  return sum % 10 === 0;
}
export function validExp(v) {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v)) return false;
  const [m, y] = v.split('/').map(Number);
  return new Date(2000 + y, m, 0, 23, 59) >= new Date();
}

// Errors only for fields the shopper has started typing.
export function fieldErrors(f) {
  const e = {}, n = digits(f.number);
  if (f.upiId && !UPI_RE.test(f.upiId.trim())) e.upiId = 'Enter a valid UPI ID, like name@bank';
  if (n && n.length < 16) e.number = 'Card number needs 16 digits';
  else if (n && !luhn(n)) e.number = 'This card number looks wrong. Check and retype it';
  if (f.exp && !validExp(f.exp)) e.exp = 'Use a future date as MM/YY';
  if (f.cvv && f.cvv.length < 3) e.cvv = 'CVV has 3 digits';
  return e;
}

export const COD_LIMIT = 5000;
export function isReady(method, f, payable) {
  const e = fieldErrors(f);
  if (method === 'upi') return !!f.upiApp || (!!f.upiId && !e.upiId);
  if (method === 'card') {
    const n = digits(f.number);
    return n.length === 16 && luhn(n) && validExp(f.exp) && f.cvv.length === 3 && f.name.trim().length > 1;
  }
  if (method === 'netbanking') return !!f.bank;
  if (method === 'cod') return payable < COD_LIMIT;
  return false;
}
