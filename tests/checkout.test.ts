import test from 'node:test';
import assert from 'node:assert/strict';
import QRCode from 'qrcode';
import { defaultSelection } from '../src/data/ingredients.ts';
import { customItem, productItem } from '../src/lib/cart.ts';
import {
  checkoutTotals,
  emptyCheckout,
  formatCep,
  formatPhone,
  validateCheckout,
} from '../src/lib/checkout.ts';
import { pixChecksum, pixPayload } from '../src/lib/pix.ts';
import { orderMessage, whatsappOrderUrl } from '../src/lib/whatsapp.ts';

const classic = productItem('classico-47');
if (!classic) throw Error('Fixture do catálogo não encontrada');
const details = { ...emptyCheckout, name: 'Cliente de Teste', phone: '(47) 99999-9999' };
function fields(payload: string) {
  const result: Record<string, string> = {};
  for (let i = 0; i < payload.length;) {
    const id = payload.slice(i, i + 2),
      size = Number(payload.slice(i + 2, i + 4));
    result[id] = payload.slice(i + 4, i + 4 + size);
    i += 4 + size;
  }
  return result;
}
test('retirada não cobra taxa e motoboy adiciona exatamente R$10 por pedido', () => {
  const items = [{ ...classic, quantity: 2 }];
  assert.deepEqual(checkoutTotals(items, details), {
    subtotal: classic.price * 2,
    delivery: 0,
    total: classic.price * 2,
  });
  assert.equal(
    checkoutTotals(items, { ...details, fulfillment: 'delivery' }).total,
    classic.price * 2 + 1000,
  );
});
test('valida contato e endereço apenas quando necessário e confere troco', () => {
  assert.equal(validateCheckout(details, 2990), null);
  assert.ok(validateCheckout({ ...details, phone: '123' }, 2990));
  assert.ok(validateCheckout({ ...details, fulfillment: 'delivery' }, 3990));
  assert.equal(
    validateCheckout(
      {
        ...details,
        fulfillment: 'delivery',
        cep: '89201-000',
        street: 'Rua de Teste',
        number: 's/n',
        neighborhood: 'Centro',
        city: 'Joinville',
        state: 'SC',
      },
      3990,
    ),
    null,
  );
  assert.ok(validateCheckout({ ...details, payment: 'cash', changeFor: '20,00' }, 2990));
  assert.equal(validateCheckout({ ...details, payment: 'cash', changeFor: '50,00' }, 2990), null);
  assert.equal(validateCheckout({ ...details, payment: 'card', changeFor: '20,00' }, 2990), null);
  assert.equal(formatPhone('47999999999'), '(47) 99999-9999');
  assert.equal(formatCep('89201000'), '89201-000');
});
test('Pix usa telefone internacional, recebedor e total em reais com checksum válido', () => {
  assert.equal(pixChecksum('123456789'), '29B1');
  const payload = pixPayload(3990, 'BRASATEST123');
  const data = fields(payload);
  assert.equal(data['54'], '39.90');
  assert.equal(data['59'], 'BRUNO MARIANO SILVA');
  assert.equal(data['60'], 'JOINVILLE');
  assert.equal(fields(data['26'])['01'], '+5547991597258');
  assert.equal(fields(data['62'])['05'], 'BRASATEST123');
  assert.equal(payload.slice(-4), pixChecksum(payload.slice(0, -4)));
  assert.ok(QRCode.create(payload, { errorCorrectionLevel: 'M' }).modules.size > 0);
  assert.throws(() => pixPayload(0, 'TEST'));
  assert.throws(() => pixPayload(1.5, 'TEST'));
});
test('mensagem separa cada montagem, quantidades, dados, taxa e Pix sem marcar pago', () => {
  const selection = defaultSelection();
  selection.proteinCount = 2;
  selection.extras.cheddar = 2;
  selection.sauce = 'house-sauce';
  const custom = { ...customItem(selection), quantity: 2 };
  const d = {
    ...details,
    fulfillment: 'delivery' as const,
    cep: '89201-000',
    street: 'Rua de Teste',
    number: '120',
    neighborhood: 'Centro',
    city: 'Joinville',
    state: 'SC',
    reference: 'Portão azul',
    recipient: 'Recebedor de Teste',
    notes: 'Tocar a campainha',
  };
  const items = [custom, classic];
  const pix = pixPayload(checkoutTotals(items, d).total, 'BRASATEST');
  const message = orderMessage(items, d, 'BRASATEST', pix);
  for (const expected of [
    '*ITEM 01 — Seu Brasa*',
    'Quantidade: 2',
    'Pão:',
    'Proteína: 2×',
    'Adicional: 2× Cheddar',
    'Molho: Molho da casa',
    'Contato: (47)',
    'Rua / avenida: Rua de Teste\nNúmero: 120',
    'Portão azul',
    'Recebedor de Teste',
    'Tocar a campainha',
    pix,
    'aguardando pagamento',
  ])
    assert.ok(message.includes(expected), expected);
  assert.match(message, /Entrega: R\$\s10,00/);
  const url = new URL(whatsappOrderUrl(items, d, 'BRASATEST', pix));
  assert.equal(url.searchParams.get('text'), message);
  assert.equal(url.host, 'wa.me');
  const pickup = orderMessage([classic], { ...d, fulfillment: 'pickup', payment: 'card' }, 'TEST');
  assert.ok(!pickup.includes('Rua de Teste'));
  assert.ok(!pickup.includes('Pix Copia e Cola'));
});

test('cada etapa valida somente os dados que o cliente está preenchendo', () => {
  const d = { ...details, fulfillment: 'delivery' as const };
  assert.equal(validateCheckout(d, 3990, 'details'), null);
  assert.ok(validateCheckout(d, 3990, 'delivery'));
  assert.equal(validateCheckout(d, 3990, 'payment'), null);
  assert.ok(validateCheckout(d, 3990));
});
test('WhatsApp mantém campos separados por linha e uma linha vazia entre blocos', () => {
  const d = {
    ...details,
    fulfillment: 'delivery' as const,
    cep: '89201-000',
    street: 'Rua de Teste',
    number: '120',
    neighborhood: 'Centro',
    city: 'Joinville',
    state: 'SC',
  };
  const text = orderMessage([classic], d, 'TEST');
  assert.ok(text.includes('Rua / avenida: Rua de Teste\nNúmero: 120'));
  assert.ok(text.includes('Cidade: Joinville\nEstado: SC\nCEP: 89201-000'));
  assert.ok(text.includes('\n\n*VALORES*\n'));
  assert.ok(text.includes('\n\n*PAGAMENTO*\n'));
  assert.ok(text.includes('Quantidade: 1\nDescrição:'));
});
