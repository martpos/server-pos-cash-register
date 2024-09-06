import { InvoiceStatus, ProductCreate } from '../apps/invoices/domain';

export function calculateInvoice(products: ProductCreate[], money_received: number, invoice_status: InvoiceStatus) {
  const total_money = products.reduce((acc, product) => acc + product.price_final * product.quantity, 0);
  const total_items = products.reduce((acc, product) => acc + product.quantity, 0);
  const change_given = money_received > total_money ? money_received - total_money : 0;

  const roundToTwoDecimals = (value: number) => Math.round(value * 100) / 100;

  const profit = roundToTwoDecimals(
    products.reduce((acc, product) => acc + (product.price_final - product.price_initial) * product.quantity, 0),
  );

  let losses = 0;

  if (invoice_status === 'pending' || invoice_status === 'paid') {
    if (profit < 0) {
      losses = -profit;
    }
    if (profit < 0 && money_received - total_money < 0) {
      losses = -profit + total_money - money_received;
    }
    if (money_received - total_money < 0) {
      losses = -profit + total_money - money_received;
    }
  }

  return {
    total_money: roundToTwoDecimals(total_money),
    money_received: roundToTwoDecimals(money_received),
    change_given: roundToTwoDecimals(change_given),
    total_items: total_items,
    profit: profit < 0 ? 0 : profit,
    losses: roundToTwoDecimals(losses),
  };
}
