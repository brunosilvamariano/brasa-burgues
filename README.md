# Brasa 47 — Smash do seu jeito

Site de hamburgueria fictícia para o portfólio da Clarideias Digitais. Next.js (App Router), React e TypeScript. Recursos visuais locais; sem CDN, fontes remotas, biblioteca de animação externa ou serviço de pedidos.

## Executar

Requer Node.js 22 ou superior e npm.

```sh
npm ci
npm run dev
```

Abrir `http://localhost:4180`.

```sh
npm run typecheck
npm test
npm run build
npm start
```

`npm run format` formata os arquivos de código e estilos. Versões ficam registradas no `package-lock.json`.

## Funcionalidades

- Cardápio filtrável por categoria, com preços demonstrativos.
- Montador com pão, proteína, quantidade, extras e molho.
- Prévia ilustrada em camadas, preço em centavos e modo de camadas separadas.
- Carrinho com quantidades, remoção, subtotal e persistência local versionada.
- Resumo e conclusão de simulação: nenhum pedido é enviado e nenhum pagamento é realizado.
- Interface responsiva; navegação por teclado; diálogo nativo com Escape; mensagens de status; suporte a movimento reduzido.

## Organização

```text
src/app/                       Rotas, metadados e composição da página
src/components/layout/         Cabeçalho e rodapé
src/components/ui/             Ícones e controle de quantidade
src/sections/                  Hero, apresentação e dúvidas
src/features/menu/             Filtros e cards do cardápio
src/features/burger-builder/   Componentes, hook e estilos do montador
src/features/cart/             Estado, persistência visual e diálogo
src/data/                      Produtos, ingredientes e preços
src/lib/                       Cálculos e validação do armazenamento
src/types/                     Tipos compartilhados
src/styles/                    Tokens, fontes e estilos globais
src/animations/                Movimento e revelação de seções
tests/                         Cálculo, seleção e persistência
public/                        Imagens, fontes, marca e ícones locais
licenses/                      Licenças dos recursos
```

## Manutenção

- Produtos e valores: `src/data/catalog.ts`.
- Ingredientes, limites e preço base: `src/data/ingredients.ts`.
- Cálculo do burger: `src/lib/pricing.ts`. Valores em centavos inteiros; preço do cardápio e preço de montagem são independentes.
- Cores e medidas globais: `src/styles/tokens.css`.
- Tipografia local: `src/styles/fonts.css`.
- Animações: `src/animations/`; estilos de cada componente ficam em seu `.module.css`.
- Persistência: `src/lib/cart.ts`, chave local `brasa47-cart-v1`. Nomes e preços são reconstruídos do catálogo, sem confiar nos valores salvos.

As fotos são conceituais e o montador é ilustrado. Não há endereço, loja real, WhatsApp, autenticação, frete ou pagamento configurados. O armazenamento local é opcional: se indisponível, a sacola continua funcionando na sessão.

O projeto fica com `noindex` por ser demonstração fictícia. Ao transformar em uma operação real, definir domínio, metadados, informações comerciais e integrações, revisar dados de alergênicos e implementar validação do pedido no servidor. Não alterar o rótulo de demonstração sem concluir essa etapa.
