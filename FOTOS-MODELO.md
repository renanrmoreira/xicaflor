# Fotos com modelo — prompt para outra sessão

Cole o bloco abaixo numa sessão nova (Claude com ferramenta de imagem, ChatGPT, Gemini etc.).

---

Você vai gerar fotos de produto com modelo para a **Xica Flor**, loja de moda feminina de Belém/PA (site: https://xicaflor.com.br). A ideia é mostrar as peças **reais** da loja vestidas numa modelo, no estilo de um e-commerce de moda clean.

## Regra mais importante

A peça tem que sair **idêntica à foto original**: mesma cor exata, mesmo tecido e textura (canelado, linho, malha), mesmo decote, comprimento, manga, franzido, botões, estampa e caimento. Nada de "melhorar" a peça. Se a cliente receber algo diferente da foto, ela devolve. Na dúvida, a foto original manda.

## A modelo (a mesma em todas as fotos)

- Mulher brasileira, entre 28 e 38 anos, pele morena clara, cabelo castanho ondulado na altura do ombro, maquiagem leve.
- Corpo real, manequim 40/42, sem aparência de passarela.
- Expressão natural e simpática, sem pose exagerada.
- Gere primeiro **uma foto de referência só da modelo** e reaproveite essa mesma pessoa em todas as imagens, para manter a consistência.

## Cena e enquadramento

- Fundo liso, bege quente bem claro (#F5EFE8), em estúdio, com luz suave e difusa e sombra leve. Sem plantas, cabideiros ou objetos.
- Formato **retrato 4:5, 1600×2000 px** (mínimo 1280×1600).
- Para cada peça, gere 3 imagens:
  1. **Frente, meio corpo** (da cabeça até o meio da coxa). Essa é a foto principal.
  2. **Costas ou 3/4**, mostrando o caimento.
  3. **Detalhe aproximado** do tecido, gola ou manga.
- Parte de baixo neutra quando a peça for uma blusa: calça de alfaiataria bege ou jeans claro. Sem acessórios chamativos (no máximo um brinco pequeno dourado).
- Sem texto, logo ou marca-d'água na imagem.

## Peças (uma por vez)

Para cada peça, eu vou te mandar a(s) foto(s) original(is) e o nome do produto. As atuais são:
- Blusa manga curta franzida em malha canelada (cores: marrom, mostarda, verde pistache). Gere uma imagem por cor.
- Regata em malha canelada com detalhes nas cavas.
- Blusa em linha.

Nomeie os arquivos assim: `<nome-do-produto>-<cor>-1-frente.jpg`, `-2-costas.jpg`, `-3-detalhe.jpg`.

Antes de cada imagem, descreva em uma linha o que você está vendo na foto original (cor, tecido, detalhes) e confirme que vai manter igual. Se algum detalhe não estiver claro na foto, pergunte em vez de inventar.

## Foto extra: destaque da página inicial

Depois das peças, gere **uma** imagem para o topo do site:
- **Fundo amarelo liso e chapado, exatamente #F8E154**, sem gradiente, sem sombra no fundo e sem cenário. A foto precisa se fundir ao amarelo do site.
- A mesma modelo, de corpo inteiro ou 3/4, vestindo uma das peças reais (de preferência a blusa franzida marrom ou mostarda), com pose natural e um leve sorriso.
- Ela fica no **terço direito** da imagem. O lado esquerdo fica livre, porque ali entra o texto do site.
- Formato horizontal **16:9, 2400×1350 px**.
- Nada de vermelho forte na roupa: o vermelho do site é reservado ao botão.
- Arquivo: `hero-amarelo.jpg`. Essa imagem não vai pelo admin: mande para o Claude no chat da loja colocar no site.

---

## Depois de gerar

1. Confira lado a lado com a peça real: cor e detalhes.
2. No admin, em **Produtos → editar a peça → Fotos**:
   - suba as imagens;
   - arraste a foto de frente com a modelo para a primeira posição;
   - mantenha a foto original da peça como última.
3. O site já comprime e gera as miniaturas no envio.
