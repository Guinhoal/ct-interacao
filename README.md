# Interação Artes Marciais

Site institucional modernizado com **Astro 7, TypeScript e CSS responsivo**. Gera páginas estáticas em `dist/`, com fotos WebP e fontes Archivo/Figtree locais. O contato acontece pelo WhatsApp central, com mensagens preparadas por unidade ou modalidade.

O rodapé inclui **“Desenvolvido pela FRZN”**, sem link, conforme solicitado. A versão original permanece em `interacao-site/` e `interacao-site.zip`; o manual e os materiais de marca também foram preservados.

Validação local: TypeScript sem erros; cinco testes de navegação aprovados; layouts conferidos em 360, 390, 768, 1024 e 1440 px; nenhuma violação nos critérios WCAG A/AA avaliados automaticamente pelo axe. Isso não substitui uma auditoria manual completa de acessibilidade.

## Usar no computador

Instale **Node.js 24**, versão recomendada e indicada em `.nvmrc`. Abra um terminal na pasta deste projeto e execute:

```sh
npm ci
npm run dev
```

Abra o endereço exibido no terminal. Para encerrar o servidor, pressione `Ctrl+C`.

| Comando | Para que serve |
| --- | --- |
| `npm ci` | Instala as versões de dependências registradas no projeto. |
| `npm run dev` | Abre o servidor local para editar e visualizar o site. |
| `npm run check` | Verifica tipos e componentes Astro. |
| `npm run build` | Gera os arquivos prontos para hospedagem em `dist/`. |
| `npm run preview` | Exibe localmente o resultado do último build. |
| `npm run test:e2e` | Executa os testes após `npm run build`; utiliza o Google Chrome instalado, sem baixar outro navegador. |

## Editar conteúdo

- `src/data/site.ts`: contatos, unidades, modalidades, perguntas frequentes e crédito FRZN.
- `src/pages/index.astro`: seções e textos da página principal.
- `src/components/`: elementos reutilizáveis, como cabeçalho e rodapé.
- `src/styles/global.css`: cores, tipografia e layout.
- `public/images/`: imagens reais em WebP; `src/assets/fonts/`: fontes locais; `public/fonts/`: licenças das fontes.

Preserve a grafia do Instagram **@interacaoartesmarcias**. A informação “a partir dos 4 anos” é institucional: a equipe deve indicar as turmas adequadas à idade.

## Publicar para apresentação

Escolha uma das opções abaixo. É possível apresentar o site pelo endereço fornecido pela plataforma, sem comprar um domínio próprio. O prazo de permanência e as condições de uso dependem da conta e da hospedagem escolhidas.

### GitHub Pages

1. Envie o projeto e `package-lock.json` para a branch `main` do [repositório ct-interacao](https://github.com/Guinhoal/ct-interacao).
2. No GitHub, abra **Settings → Pages → Build and deployment → Source** e selecione **GitHub Actions**. É necessário acesso de administrador ou mantenedor para configurar Pages.
3. Abra **Actions** e acompanhe o workflow **Publicar no GitHub Pages**. Ele também pode ser iniciado pelo botão **Run workflow**.

O arquivo `.github/workflows/deploy.yml` verifica, compila e envia o site a cada atualização de `main`, usando Node 24. O build dessa opção configura o caminho `/ct-interacao/` automaticamente.

**Endereço esperado, ainda não confirmado como publicado:** [guinhoal.github.io/ct-interacao/](https://guinhoal.github.io/ct-interacao/).

A disponibilidade de Pages para repositórios privados depende do plano. Consulte o [guia oficial do GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

### Vercel ou Netlify

Na plataforma escolhida, crie um projeto importando `Guinhoal/ct-interacao` do GitHub e autorize o acesso ao repositório. Confira:

| Configuração | Valor |
| --- | --- |
| Framework | Astro |
| Branch | `main` |
| Pasta raiz | Raiz do repositório |
| Comando de build | `npm run build` |
| Pasta de saída/publicação | `dist` |
| Node.js | `24` |

Os arquivos `vercel.json` e `netlify.toml` já contêm as configurações de build. Conclua a publicação no painel e use o endereço gerado. Veja as orientações oficiais de [Vercel](https://vercel.com/docs/builds/configure-a-build) e [Netlify](https://docs.netlify.com/manage/projects/add-new-project/).

Para publicar na raiz dessas plataformas, mantenha `DEPLOY_BASE_PATH` sem valor ou como `/`. Depois de escolher o endereço definitivo de apresentação, você pode definir `PUBLIC_SITE_URL` com a URL completa e gerar um novo build.

### Alternativa sem conectar o repositório: Netlify Drop

Execute `npm run build` e, conectado à sua conta, abra [Netlify Drop](https://app.netlify.com/drop). Arraste a pasta **`dist`**, que contém `index.html` e os assets. Se receber o site em ZIP, extraia primeiro e arraste a pasta com esses arquivos. Para atualizar, gere novamente o build e envie a nova pasta na área de publicação do mesmo projeto. Consulte o [guia do Netlify Drop](https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/).

Use um build com caminho `/` nessa alternativa. Não envie a pasta `src` nem um build preparado com `/ct-interacao/`.

## Informações que podem ser acrescentadas

- Horários e valores de cada turma, quando o proprietário quiser divulgá-los.
- Faixas etárias atendidas por modalidade e unidade.
- Retrato identificado do Mestre Lecio.
- Confirmação da unidade mostrada em eventual foto de fachada.

Enquanto esses dados não forem fornecidos, o site orienta a consultar a equipe. Não há preços, horários, vagas ou ofertas inventados.
