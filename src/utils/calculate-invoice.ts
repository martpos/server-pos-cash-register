import { InvoiceStatus, ProductCreate } from '../apps/invoices/domain';

export function calculateInvoice(products: ProductCreate[], money_received: number, invoice_status: InvoiceStatus) {
  let total_money = 0;
  let total_items = 0;
  let subtotal = 0;
  let profit = 0;
  let taxes = 0;

  for (const product of products) {
    const productTotal = product.price_final * product.quantity;
    const productTax = productTotal * (product.iva / 100);

    total_money += product.price_final_plus_iva * product.quantity;
    subtotal += productTotal;
    profit += (product.price_final_plus_iva - product.initial_price) * product.quantity;
    total_items += product.quantity;
    taxes += productTax;
  }

  const roundToTwoDecimals = (value: number) => Math.round(value * 100) / 100;
  const change_given = money_received > total_money ? money_received - total_money : 0;
  const rounded_profit = roundToTwoDecimals(profit);
  let losses = 0;

  if (invoice_status === 'pending' || invoice_status === 'paid') {
    if (profit < 0 || money_received < total_money) {
      losses = roundToTwoDecimals(Math.max(-profit, total_money - money_received));
    }
  }

  return {
    total_money: roundToTwoDecimals(total_money),
    money_received: roundToTwoDecimals(money_received),
    change_given: roundToTwoDecimals(change_given),
    total_items,
    profit_plus_taxes: rounded_profit < 0 ? 0 : rounded_profit,
    losses,
    taxes_amount: roundToTwoDecimals(taxes),
    profit: roundToTwoDecimals(rounded_profit - taxes),
    subtotal: roundToTwoDecimals(subtotal),
  };
}
