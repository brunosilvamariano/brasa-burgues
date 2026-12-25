# Movimento

`public/animations/burger-assembly/` contém 12 quadros SVG transparentes e `sequence.json` com a ordem. Cada quadro tem 800 × 720. O último serve como alternativa estática.

São recursos visuais de pré-produção, sem scripts ou motor de animação. A sequência demonstra o encaixe das camadas. Interação, temporização e resposta à seleção serão implementadas depois.

Os ingredientes individuais também poderão ser animados diretamente, evitando carregar uma sequência no site. O estado da seleção deve ficar separado da lógica de movimento. Respeitar a preferência de movimento reduzido.

`preview.webp` é uma prévia animada com os mesmos 12 quadros. Não substitui a lógica interativa. Em movimento reduzido, usar o último quadro SVG.
