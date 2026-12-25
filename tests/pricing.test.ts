import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultSelection } from '../src/data/ingredients.ts';
import { burgerPrice, normalizeSelection, selectionKey } from '../src/lib/pricing.ts';
import { cartTotal, customItem, productItem, restoreCart, serializeCart } from '../src/lib/cart.ts';

test('combinação inicial custa R$ 29,90 em centavos inteiros', () => {
  assert.equal(burgerPrice(defaultSelection()), 2990);
});
test('adicionar proteína e remover extras recalcula o preço sem valores negativos', () => {
  const s = defaultSelection();
  s.proteinCount = 2;
  assert.equal(burgerPrice(s), 4190);
  s.protein = 'chickpea-patty';
  s.proteinCount = 1;
  s.extras.cheddar = 0;
  s.extras.pickles = 0;
  s.sauce = 'none';
  assert.equal(burgerPrice(s), 2290);
});
test('seleção inválida é rejeitada em vez de carregar quantidades arbitrárias', () => {
  for (const count of [-1, 0, 1.5, 3])
    assert.equal(normalizeSelection({ ...defaultSelection(), proteinCount: count }), null);
  const s = defaultSelection();
  s.extras.cheddar = 9;
  assert.equal(normalizeSelection(s), null);
  assert.equal(normalizeSelection(null), null);
});
test('preço não muda com a tampa de pão e a chave é estável', () => {
  const s = defaultSelection();
  const copy = structuredClone(s);
  assert.equal(selectionKey(s), selectionKey(copy));
  copy.bread = 'brioche-top';
  assert.equal(burgerPrice(copy), burgerPrice(s));
  assert.notEqual(selectionKey(copy), selectionKey(s));
});
test('restauração não confia em preços ou nomes injetados no armazenamento', () => {
  const cart = restoreCart(
    JSON.stringify({
      version: 1,
      items: [
        { productId: 'classico-47', quantity: 2, price: 1, name: 'Outro' },
        { productId: 'nao-existe', quantity: 1 },
      ],
    }),
  );
  assert.equal(cart.length, 1);
  assert.equal(cart[0].name, 'Clássico 47');
  assert.equal(cartTotal(cart), 5980);
});
test('JSON inválido e versões desconhecidas não quebram o carrinho', () => {
  assert.deepEqual(restoreCart('{'), []);
  assert.deepEqual(restoreCart(null), []);
  assert.deepEqual(restoreCart(JSON.stringify({ version: 2, items: [] })), []);
});
test('carrinho personalizado e produtos preservam seleções após recarregar', () => {
  const custom = customItem(defaultSelection());
  custom.quantity = 2;
  const product = productItem('batata-frita')!;
  const items = [custom, product];
  const restored = restoreCart(serializeCart(items));
  assert.equal(restored.length, 2);
  assert.equal(cartTotal(restored), 7470);
  assert.deepEqual(restored[0].selection, custom.selection);
});
test('entradas duplicadas e quantidades acima do limite são tratadas', () => {
  const cart = restoreCart(
    JSON.stringify({
      version: 1,
      items: [
        { productId: 'classico-47', quantity: 19 },
        { productId: 'classico-47', quantity: 19 },
        { productId: 'batata-frita', quantity: 999 },
      ],
    }),
  );
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 20);
});
