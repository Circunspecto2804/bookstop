# BookStop

Versão demonstrativa da BookStop para o GitHub Pages. O catálogo de 48 livros e 27 jogos abre sem pedir login, e-mail ou documentos. Reservas, favoritos, QR Codes e a assinatura de R$ 79,90/mês são simulações locais; não há cobrança, cadastro real ou acesso físico.

## Publicação sem comandos no Windows

1. Extraia todos os arquivos do ZIP. A pasta `docs` já contém o site compilado. Você não precisa instalar Node.js para publicá-lo.
2. No [GitHub Desktop](https://desktop.github.com/), entre na sua conta e use **File → New Repository** para criar um repositório chamado exatamente **bookstop**. Escolha uma pasta local para o repositório.
3. Copie **o conteúdo extraído**, incluindo a pasta `docs`, para dentro da pasta local do repositório. Não envie o ZIP nem deixe `docs` dentro de outra subpasta.
4. No GitHub Desktop, escreva um resumo, como `Publicar BookStop`, clique em **Commit to main** e depois em **Publish repository**. Para hospedar com o GitHub Free, deixe a opção **Keep this code private** desmarcada. Isso torna o repositório e o código públicos.
5. Abra o repositório no GitHub. Em **Settings → Pages**, escolha **Deploy from a branch**, selecione **main** e **/docs**, e clique em **Save**. Quando o GitHub terminar, o endereço do site aparece na mesma tela. Para um repositório pessoal chamado `bookstop`, o formato usual é `https://SEU-USUARIO.github.io/bookstop/`.

Guias oficiais: [publicar pelo GitHub Desktop](https://docs.github.com/pt/desktop/overview/creating-your-first-repository-using-github-desktop) e [configurar o GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Se quiser editar depois

Instale Node.js 22.13 ou superior, abra o terminal na pasta que contém `package.json` e rode `npm ci` e `npm run dev` para editar. As páginas estão em `app/`; os produtos e preços, em `lib/catalog.ts`.

Para gerar os arquivos de publicação pelo PowerShell:

```powershell
$env:BOOKSTOP_BASE_PATH = "/bookstop"
npm run build
npm test
```

O resultado sai em `out/`. Substitua a pasta de publicação `docs/` por uma cópia completa de `out/`, inclusive `.nojekyll`, e envie a alteração ao GitHub. Se mudar o nome do repositório, ajuste também `BOOKSTOP_BASE_PATH` para o novo nome antes de compilar. Para um site no endereço raiz, use uma variável vazia.
