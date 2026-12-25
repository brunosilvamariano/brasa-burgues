import type { CartItem } from '../types/catalog.ts';
import { money } from './pricing.ts';
import { cartTotal } from './cart.ts';
export function whatsappOrderUrl(items: CartItem[]): string {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  if (!phone || !/^55[1-9][0-9]{10}$/.test(phone))
    throw new Error('Configure NEXT_PUBLIC_WHATSAPP_NUMBER com DDI e DDD.');
  const lines = [
    'Olá! Quero fazer um pedido na Brasa 47.',
    '',
    ...items.flatMap((item, index) => [
      index + 1 + '. ' + item.quantity + ' × ' + item.name,
      'Ingredientes: ' + item.description,
      'Valor unitário: ' + money(item.price),
      'Subtotal: ' + money(item.price * item.quantity),
      '',
    ]),
    'Total dos itens: ' + money(cartTotal(items)),
    '',
    'Podem confirmar a disponibilidade, o valor da entrega e as formas de pagamento?',
  ];
  return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(lines.join('\n'));
}
