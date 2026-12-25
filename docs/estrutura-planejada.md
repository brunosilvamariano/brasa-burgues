# Next.js + TypeScript — estrutura reservada

```text
brasa-47-recursos/
├── public/
│   ├── brand/                      # SVGs, favicon e ícones da marca
│   ├── fonts/bricolage-grotesque/   # WOFF2 local
│   ├── icons/interface/            # 20 SVGs independentes
│   ├── images/
│   │   ├── hero/                   # Desktop e mobile, WebP
│   │   ├── products/               # Três hambúrgueres
│   │   ├── ingredients/
│   │   │   ├── bread/              # Tampa lisa, gergelim e base
│   │   │   ├── protein/            # Carne, grão-de-bico e bacon
│   │   │   ├── cheese/             # Cheddar
│   │   │   ├── vegetables/         # Alface, tomate, cebola e picles
│   │   │   └── sauces/             # Casa e ervas
│   │   ├── sides/                  # Batatas
│   │   ├── drinks/                 # Refrigerante
│   │   ├── combos/                 # Composição demonstrativa
│   │   └── backgrounds/            # Fundo SVG local
│   └── animations/burger-assembly/
│       ├── frames/                 # 12 SVGs, sem scripts
│       └── sequence.json
├── design/
│   ├── originals/                  # Fotos originais PNG
│   └── previews/                   # Marca, montador e painel geral
├── src/
│   ├── app/                        # App Router, reservado
│   ├── components/{layout,ui}/
│   ├── features/
│   │   ├── burger-builder/{components,hooks,styles}/
│   │   ├── menu/components/
│   │   ├── cart/components/
│   │   └── checkout/components/
│   ├── styles/
│   ├── animations/
│   ├── data/
│   ├── types/
│   └── lib/
├── docs/
└── licenses/
```

## Arquivos previstos, ainda não criados

- App Router: `src/app/layout.tsx`, `src/app/page.tsx`.
- Layout: `Header.tsx`, `Header.module.css`, `Footer.tsx`, `Footer.module.css`.
- Interface: Button, Modal e QuantityControl, cada um com seus arquivos e estilos.
- Montador: `BurgerBuilder.tsx`, `BurgerPreview.tsx`, `IngredientPicker.tsx`, com estilos separados e hooks próprios para seleção e estado.
- Cardápio: `MenuSection.tsx`, `ProductCard.tsx` e estilos individuais.
- Carrinho: `CartDrawer.tsx`, `CartItem.tsx`, estado e estilos separados.
- Finalização: `CheckoutSummary.tsx` e integração em arquivo próprio, somente quando o destino dos pedidos for definido.
- Dados: produtos, ingredientes e configurações da marca em arquivos distintos.
- Estilos globais: `tokens.css`, `fonts.css`, `globals.css`, com carregamento local.
- Tipos: `product.ts`, `ingredient.ts`, `cart.ts`.
- Movimento: arquivos próprios para montagem, transições e preferência de movimento reduzido.

## Manutenção

Um componente por arquivo, sem arquivos gigantes. Dados e cálculo de preços separados da renderização. Recursos com nomes estáveis e sem URLs de CDN. SVGs inline podem herdar `currentColor`; como imagem, usar uma cor própria ou uma variante apropriada. Não resolver estilos locais com regras globais.

Dependências serão instaladas localmente com versões e lockfile na implementação. Não copiar `node_modules` para esta entrega. Originais de edição ficam fora da pasta pública. `.gitkeep` apenas preserva diretórios vazios e não representa funcionalidade implementada.
