import type { CartItem } from '../types/catalog.ts';
import { money } from './pricing.ts';
import { checkoutTotals, itemDetails, PIX_RECEIVER, type CheckoutDetails } from './checkout.ts';
export function orderMessage(
  items: CartItem[],
  details: CheckoutDetails,
  reference: string,
  pix?: string,
): string {
  const totals = checkoutTotals(items, details);
  const lines = [
    '*BRASA 47 — SOLICITAÇÃO DE PEDIDO*',
    `Referência: ${reference}`,
    '',
    '*CLIENTE*',
    `Nome: ${details.name.trim()}`,
    `Contato: ${details.phone}`,
    '',
    '*ITENS DO PEDIDO*',
    ...items.flatMap((item, index) => [
      `*ITEM ${String(index + 1).padStart(2, '0')} — ${item.name}*`,
      `Quantidade: ${item.quantity}`,
      ...itemDetails(item),
      `Valor unitário: ${money(item.price)}`,
      `Subtotal do item: ${money(item.price * item.quantity)}`,
      '',
    ]),
    '*RECEBIMENTO*',
    ...(details.fulfillment === 'delivery'
      ? [
          'Modalidade: entrega por motoboy',
          `Recebedor: ${details.recipient.trim() || details.name.trim()}`,
          `Rua / avenida: ${details.street.trim()}`,
          `Número: ${details.number.trim()}`,
          ...(details.complement.trim() ? [`Complemento: ${details.complement.trim()}`] : []),
          `Bairro: ${details.neighborhood.trim()}`,
          `Cidade: ${details.city.trim()}`,
          `Estado: ${details.state}`,
          `CEP: ${details.cep}`,
          `Referência do local: ${details.reference.trim() || 'não informada'}`,
        ]
      : ['Modalidade: retirada no local', 'Horário: combinar com a loja']),
    '',
    '*VALORES*',
    `Itens: ${money(totals.subtotal)}`,
    `Entrega: ${details.fulfillment === 'delivery' ? money(totals.delivery) : 'sem taxa (retirada)'}`,
    `Total: ${money(totals.total)}`,
    '',
    '*PAGAMENTO*',
    details.payment === 'pix'
      ? 'Forma: Pix'
      : details.payment === 'card'
        ? 'Forma: cartão na retirada / entrega'
        : 'Forma: dinheiro',
    'Status: aguardando pagamento e confirmação da loja',
    ...(details.payment === 'card' ? ['Maquininha: confirmar com a loja'] : []),
    ...(details.payment === 'cash'
      ? [
          details.changeFor
            ? `Troco para: ${money(Math.round(Number(details.changeFor.replace(',', '.')) * 100))}`
            : 'Não preciso de troco',
        ]
      : []),
    ...(details.payment === 'pix' && pix
      ? [
          `Recebedor: ${PIX_RECEIVER.name}`,
          `Chave: ${PIX_RECEIVER.key}`,
          '',
          'Pix Copia e Cola:',
          pix,
        ]
      : []),
    '',
    '*OBSERVAÇÕES*',
    details.notes.trim() || 'Sem observações.',
    '',
    '*CONFIRMAÇÃO COM A LOJA*',
    'Confirmar disponibilidade dos itens.',
    ...(details.fulfillment === 'delivery'
      ? ['Confirmar cobertura do endereço e prazo de entrega.']
      : ['Combinar local e horário de retirada.']),
    'Pedido e pagamento sujeitos à confirmação da loja.',
  ];
  return lines.join('\n');
}
export function whatsappOrderUrl(
  items: CartItem[],
  details: CheckoutDetails,
  reference: string,
  pix?: string,
): string {
  const configured = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5547991597258').replace(
    /\D/g,
    '',
  );
  const phone = /^55[1-9][0-9]{10}$/.test(configured) ? configured : '5547991597258';
  return `https://wa.me/${phone}?text=${encodeURIComponent(orderMessage(items, details, reference, pix))}`;
}
