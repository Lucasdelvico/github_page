Black Notes — Loja de Instrumentos Musicais

O projeto foi desenvolvido com HTML5, CSS3 e JavaScript, sem necessidade de frameworks para o funcionamento principal.


HTML5: Estrutura e conteúdo das páginas e seções.
CSS3: Cores, tipografia, espaçamentos, componentes e responsividade.
JavaScript: Navegação dinâmica, pesquisa, filtros, carrinho, tema e validação do formulário.

Mantenha os três arquivos principais na mesma pasta:
black-notes-atualizado/
├── index.html
├── style.css
└── script.js
- index.html: contém a estrutura do site, textos, navegação, formulários e áreas onde os produtos são inseridos.
- style.css: define a identidade visual, os componentes, os estados visuais e os ajustes para diferentes tamanhos de tela.
- script.js: contém os dados demonstrativos dos produtos e as funções responsáveis pelas interações.

O HTML carrega os arquivos externos no cabeçalho:
<link rel="stylesheet" href="style.css">
<script src="script.js" defer></script>
O atributo defer faz o navegador executar o JavaScript depois de interpretar o documento HTML, evitando que o script tente acessar elementos antes de eles existirem.

Etapa 1 — Planejamento da interface
Primeiro, foi definida a finalidade do site: apresentar uma loja de instrumentos musicais com navegação simples e foco nos produtos.

Foram planejadas as seguintes áreas:
1. Cabeçalho com marca, pesquisa, controle de tema e carrinho.
2. Menu de navegação por seções e categorias.
3. Página inicial com destaque visual e vantagens da loja.
4. Catálogo com filtros e ordenação.
5. Página de promoções.
6. Formulário de contato.
7. Rodapé com links e informações institucionais.
8. Painel lateral do carrinho.

Etapa 2 — Construção da estrutura HTML
No arquivo index.html, foi criada a estrutura semântica do site.

Foram utilizados elementos como:
- <header> para o cabeçalho.
- <nav> para a navegação.
- <main> para o conteúdo principal.
- <section> para separar as áreas.
- <article> para conteúdos independentes, como cartões.
- <form>, <label>, <input> e <textarea> para pesquisa e contato.
- <footer> para o rodapé.
- <button> para ações interativas.

Etapa 3 — Definição da identidade visual com CSS
No arquivo style.css, foi criada a identidade visual da Black Notes.

A paleta principal utiliza:
- Preto e tons escuros: fundo e áreas de destaque.
- Branco e tons claros: textos e superfícies de contraste.
- Dourado: detalhes, botões e elementos que merecem destaque.
O CSS também define:
- Tipografia e hierarquia dos títulos.
- Grades de produtos.
- Cartões, botões, campos e filtros.
- Estados de foco e interação.
- Painel lateral do carrinho.
- Tema claro alternativo.
- Regras responsivas para telas menores.
As regras de responsividade utilizam media queries para reorganizar os elementos em celulares e tablets.

Etapa 4 — Cadastro dos produtos em JavaScript
No início de script.js, existe um array chamado products. Cada objeto representa um produto e possui informações como:
- id: identificador do produto.
- name: nome.
- category: categoria.
- price: preço atual.
- old: preço anterior, quando há promoção.
- image: endereço da imagem.
- tag: etiqueta opcional, como “Destaque” ou “Oferta”.
Para adicionar ou alterar produtos demonstrativos, edite esse array. Os valores e imagens atuais são exemplos de apresentação, não um estoque conectado a uma loja real.

Etapa 5 — Criação dos cartões de produtos
A função productCard(p) monta o HTML de cada cartão usando os dados do produto.

A função renderProducts(list, target) recebe uma lista de produtos e o seletor do espaço onde os cartões devem aparecer. Se a lista estiver vazia, apresenta uma mensagem informando que nenhum produto foi encontrado.

Assim, o mesmo modelo de cartão pode ser reutilizado na página inicial, no catálogo e na área de promoções.

Etapa 6 — Pesquisa, filtros e ordenação
A função filteredProducts() combina os critérios selecionados pelo visitante:
1. Texto digitado no campo de pesquisa.
2. Categoria ativa.
3. Preço máximo.
4. Tipo de ordenação.
A pesquisa considera o nome e a categoria do produto. A ordenação permite visualizar os produtos recomendados, por menor preço, por maior preço ou por nome.

A função renderCatalog() atualiza a grade, a quantidade de resultados e o estado visual dos filtros.

Etapa 7 — Navegação entre seções
O site utiliza áreas de conteúdo que são alternadas por JavaScript. A função showView(name) ativa a seção correspondente e atualiza o estado do menu.

Os links e botões com data-view indicam qual seção deve ser exibida. Os itens com data-category direcionam o visitante ao catálogo já filtrado pela categoria escolhida.

Essa abordagem permite navegar entre as áreas sem criar vários arquivos HTML separados.

Etapa 8 — Implementação do carrinho
O carrinho é controlado por um array chamado cart.

As principais funções são:
- addToCart(id): adiciona um produto ou aumenta sua quantidade.
- changeQty(id, delta): aumenta ou diminui a quantidade.
- removeItem(id): remove um item.
- renderCart(): atualiza os itens, o contador e o subtotal.
- openCart() e closeCart(): abrem e fecham o painel lateral.
- saveCart(): salva o conteúdo no localStorage.

O navegador mantém os dados do carrinho na chave blackNotesCart. Isso permite recuperar o carrinho quando a página é aberta novamente no mesmo navegador.

Etapa 9 — Alternância entre tema escuro e claro
O botão identificado por themeToggle alterna a classe light-theme no elemento <body>.

A preferência é armazenada no localStorage, usando a chave blackNotesTheme. Quando o site é carregado, o JavaScript verifica essa preferência e aplica o tema salvo.

Etapa 10 — Formulário de contato
O formulário possui campos para nome, e-mail, assunto e mensagem.

Os atributos HTML required, minlength e type="email" ajudam a validar os dados antes da exibição da confirmação.

Importante: o formulário é demonstrativo. O JavaScript impede o envio tradicional e mostra uma mensagem de validação, mas não encaminha os dados por e-mail nem os grava em um servidor. Para isso, será necessário integrar um backend ou um serviço de formulários.

Etapa 11 — Finalização da compra demonstrativa
O botão de finalização apresenta uma mensagem informando que a compra é apenas uma simulação.

Nenhuma cobrança é feita e nenhum pedido real é criado. Para transformar essa etapa em uma compra real, será necessário implementar um backend, gerenciamento de pedidos e integração segura com um provedor de pagamentos.

Etapa 12 — Acessibilidade e usabilidade
Foram incluídos recursos para tornar a navegação mais clara:
- Link “Pular para o conteúdo”.
- Estrutura HTML semântica.
- Rótulos associados aos campos.
- Textos alternativos para imagens.
- Nomes acessíveis em botões de ícone.
- Mensagens de atualização com aria-live e role="status".
- Estados de foco visíveis definidos no CSS.
- Layout adaptável a telas menores.
- Contraste visual baseado na combinação de tons escuros, claros e dourados.

O projeto considera princípios associados às heurísticas de Nielsen, como visibilidade do estado do sistema (por exemplo, contador e mensagens do carrinho), consistência, prevenção de erros por validação de campos e reconhecimento em vez de memorização por meio de categorias e filtros visíveis.

Essas escolhas representam aplicações práticas de princípios de usabilidade; não significam que tenha sido realizada uma auditoria formal de acessibilidade ou um teste com usuários.

Como executar o projeto localmente

1. Baixe o arquivo ZIP do projeto.
2. Extraia o conteúdo para uma pasta do computador.
3. Confira se index.html, style.css e script.js estão juntos na mesma pasta.
4. Abra index.html no navegador.
Para desenvolvimento, também é possível abrir a pasta no Visual Studio Code e utilizar uma extensão de servidor local, como o Live Server.












