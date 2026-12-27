import type { CartItem } from '../types/catalog.ts';
import { extraOrder, ingredients } from '../data/ingredients.ts';
import { cartTotal } from './cart.ts';

export const DELIVERY_FEE_CENTS = 1000;
export const PIX_RECEIVER = {
  key: '+5547991597258',
  name: 'BRUNO MARIANO SILVA',
  city: 'JOINVILLE',
};
export type CheckoutDetails = {
  name: string;
  phone: string;
  fulfillment: 'pickup' | 'delivery';
  cep: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  reference: string;
  recipient: string;
  payment: 'pix' | 'card' | 'cash';
  changeFor: string;
  notes: string;
};
export const emptyCheckout: CheckoutDetails = {
  name: '',
  phone: '',
  fulfillment: 'pickup',
  cep: '',
  street: '',
  number: '',
  complement: '',
  neighborhood: '',
  city: '',
  state: '',
  reference: '',
  recipient: '',
  payment: 'pix',
  changeFor: '',
  notes: '',
};
export const digits = (value: string) => value.replace(/\D/g, '');
export function formatPhone(value: string) {
  const d = digits(value).slice(0, 11);
  if (d.length < 3) return d ? `(${d}` : '';
  const tail = d.slice(2);
  const split = tail.length > 8 ? 5 : 4;
  return `(${d.slice(0, 2)}) ${tail.slice(0, split)}${tail.length > split ? '-' + tail.slice(split) : ''}`;
}
export const formatCep = (value: string) =>
  digits(value)
    .slice(0, 8)
    .replace(/(\d{5})(\d)/, '$1-$2');
export function checkoutTotals(items: CartItem[], details: CheckoutDetails) {
  const subtotal = cartTotal(items);
  const delivery = details.fulfillment === 'delivery' ? DELIVERY_FEE_CENTS : 0;
  return { subtotal, delivery, total: subtotal + delivery };
}
export function itemDetails(item: CartItem): string[] {
  const s = item.selection;
  if (!s) return [`Descrição: ${item.description}`];
  return [
    `Pão: ${ingredients[s.bread].name}`,
    `Proteína: ${s.proteinCount}× ${ingredients[s.protein].name}`,
    ...(() => {
      const selected = extraOrder.filter((id) => s.extras[id] > 0);
      return selected.length
        ? selected.map((id) => `Adicional: ${s.extras[id]}× ${ingredients[id].name}`)
        : ['Adicionais: sem adicionais'];
    })(),
    `Molho: ${s.sauce === 'none' ? 'sem molho' : ingredients[s.sauce].name}`,
  ];
}
export function validateCheckout(
  d: CheckoutDetails,
  total: number,
  step: 'details' | 'delivery' | 'payment' | 'all' = 'all',
): string | null {
  if (step === 'details' || step === 'all') {
    if (d.name.trim().length < 2) return 'Informe seu nome para identificar o pedido.';
    if (!/^[1-9][0-9]{9,10}$/.test(digits(d.phone))) return 'Informe um telefone válido com DDD.';
  }
  if (
    !['pickup', 'delivery'].includes(d.fulfillment) ||
    !['pix', 'card', 'cash'].includes(d.payment)
  )
    return 'Confira a entrega e o pagamento.';
  if (d.fulfillment === 'delivery' && (step === 'delivery' || step === 'all')) {
    if (digits(d.cep).length !== 8) return 'Informe um CEP com 8 dígitos.';
    if (
      d.street.trim().length < 3 ||
      !d.number.trim() ||
      d.neighborhood.trim().length < 2 ||
      d.city.trim().length < 2 ||
      !/^[A-Z]{2}$/.test(d.state)
    )
      return 'Complete rua, número, bairro, cidade e estado para a entrega.';
  }
  if (d.payment === 'cash' && d.changeFor && (step === 'payment' || step === 'all')) {
    const cents = Number(d.changeFor.replace(',', '.')) * 100;
    if (!Number.isFinite(cents) || Math.round(cents) < total)
      return 'O valor para troco precisa ser igual ou maior que o total.';
  }
  return null;
}
