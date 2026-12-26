# Brasa 47 — Smash do seu jeito

Site Brasa 47 desenvolvido pela Clarideias Digitais. Next.js (App Router), React e TypeScript. Recursos visuais locais; sem CDN, fontes remotas, biblioteca de animação externa com pedidos pelo WhatsApp.

## Executar

Requer Node.js 22 ou superior e npm.

```sh
npm ci
npm run dev
```

Abrir `http://localhost:4180`.

```sh
npm run typecheck
npm run build
npm start
```

`npm run format` formata os arquivos de código e estilos. Versões ficam registradas no `package-lock.json`.

## Funcionalidades

- Cardápio filtrável por categoria, com fotos circulares nas categorias e navegação fixa durante a rolagem.
- Cards com quantidade editável na sacola e botões compactos no celular.
- Hero fotográfico em camadas, com abertura suave pelo mouse ou pela rolagem.
- Montador com pão, proteína, quantidade, extras e molho.
- Prévia fotográfica em camadas, preço em centavos e modo de camadas separadas.
- Prévia compacta fixa no celular enquanto o cliente escolhe os ingredientes.
- A primeira visita inicia o montador apenas com pão, sem proteína, extras ou molho pré-selecionados.
- A montagem em andamento, a bebida e a etapa ficam salvas neste navegador para continuar depois.
- Reiniciar a montagem limpa o recheio e a bebida, mantendo apenas o pão, inclusive após recarregar.
- Carrinho com quantidades, remoção, subtotal e persistência local versionada.
- Revisão do pedido e abertura do WhatsApp com itens, ingredientes, quantidades e valores. O cliente precisa enviar a mensagem.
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
public/                        Imagens, fontes, marca e ícones locais
licenses/                      Licenças dos recursos
```

## Manutenção

- Produtos e valores: `src/data/catalog.ts`.
- Ingredientes, limites e preço base: `src/data/ingredients.ts`.
- Cálculo do burger: `src/lib/pricing.ts`. Valores em centavos inteiros; preço do cardápio e preço de montagem são independentes.
- Fotos do montador e áreas de cada ingrediente: `src/data/ingredientPhotos.ts`. As folhas fotográficas ficam em `public/images/ingredients/` e `public/images/hero/`; os prompts estão em `docs/builder-photo-art.md` e `docs/hero-layer-art.md`.
- Cores e medidas globais: `src/styles/tokens.css`.
- Compartilhamento: `src/app/layout.tsx`; imagem fornecida em `public/images/social/brasa47-share.png`. Metadados Open Graph e Twitter usam endereço público em produção, mesmo quando uma variável local aponta para localhost.
- Tipografia local: `src/styles/fonts.css`.
- Animações: `src/animations/`; estilos de cada componente ficam em seu `.module.css`.
- Rascunho do montador: `src/features/burger-builder/hooks/useBurgerBuilder.ts`, chave local `brasa47-builder-v1`; composição validada antes de restaurar e preços recalculados pelo catálogo. Não lê nem modifica a sacola. Sem armazenamento disponível, continua funcionando sem salvar.
- Persistência da sacola: `src/lib/cart.ts`, chave local `brasa47-cart-v1`. Nomes e preços são reconstruídos do catálogo, sem confiar nos valores salvos.

## Configuração local

O arquivo .env já está configurado nesta máquina. NEXT_PUBLIC_WHATSAPP_NUMBER=5547991597258 define o destinatário. NEXT_PUBLIC_SITE_URL=http://localhost:4180 é o endereço local; troque pelo domínio efetivo ao publicar e gere um novo build. O .env permanece fora do Git; .env.example documenta a configuração.

O atendimento confirma disponibilidade, entrega e pagamento pelo WhatsApp. O site não cobra, não calcula frete e não confirma automaticamente pedidos. Os preços devem ser conferidos pelo atendimento. As fotos e o montador são representações visuais. A indexação permanece desativada até definir o domínio.
