# Revisão da implementação

- Next.js + TypeScript com CSS Modules, dados, componentes e animações em arquivos separados.
- Recursos visuais e fonte servidos localmente, sem CDN.
- Build de produção, verificação TypeScript e Prettier aprovados.
- Oito testes automatizados aprovados: preços, limites e restauração da sacola.
- Revisão no navegador em desktop e viewport de 390 × 844: cardápio, montador, atualização de preço, extras, sacola, revisão e conclusão simulada.
- Imagens carregadas e ausência de rolagem horizontal verificadas no celular.
- Corrigidos contraste do link da capa móvel e título acessível do SVG; novo carregamento sem recorrência do aviso de hidratação.
- Projeto fictício para portfólio: pedidos e valores demonstrativos; não há checkout real, pagamento ou envio a restaurante.
- Indexação desativada por padrão. Configure NEXT_PUBLIC_SITE_URL e revise robots antes de uma publicação indexável.

## Executar

npm ci
npm run dev

Acesse http://127.0.0.1:4180.
