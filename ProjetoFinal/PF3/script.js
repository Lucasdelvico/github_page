const listaDestaques = [
  {
    id: 1,
    nome: "Guitarra Stratocaster Sunburst",
    categoria: "Guitarras",
    badge: "EM ALTA",
    preco: 1890,
    promo: true,
    img: "https://cdn.awsli.com.br/2500x2500/157/157612/produto/244930358aeab8a8a6a.jpg"
  },
  {
    id: 2,
    nome: "Guitarra Les Paul Gold Top",
    categoria: "Guitarras",
    badge: "SÉRIES BN",
    preco: 2750,
    promo: false,
    img: "https://www.royalmusic.com.br/wp-content/uploads/2026/09/10011267-01.jpg"
  },
  {
    id: 3,
    nome: "Contrabaixo Precision Bass",
    categoria: "Contrabaixos",
    badge: "OFERTA",
    preco: 1650,
    promo: true,
    img: "https://serenata.vteximg.com.br/arquivos/ids/3126261-1000-1000/CB-SQUIER-CV-60-PB-LRL-OWT_IMG2.jpg?v=639166936805630000"
  },
  {
    id: 4,
    nome: "Violão Folk Elétrico Aço",
    categoria: "Violão",
    badge: null,
    preco: 1240,
    promo: false,
    img: "https://images.tcdn.com.br/img/img_prod/757946/violao_aco_eletrico_folk_cutaway_giannini_gf1d_ceq_13111_1_8d1fb1f2e4119407a9c0106c89994a1e.png"
  },
  {
    id: 5,
    nome: "Pedal Overdrive Warm Drive",
    categoria: "Pedais",
    badge: "OFERTA",
    preco: 540,
    promo: true,
    img: "https://m.media-amazon.com/images/I/61EYJLv7AbL.jpg"
  },
  {
    id: 12,
    nome: "Guitarra Telecaster Vintage",
    categoria: "Guitarras",
    badge: "SÉRIES BN",
    preco: 2150,
    promo: false,
    img: "https://images.tcdn.com.br/img/img_prod/1315379/guitarra_telecaster_fender_squier_classic_vintage_70s_custom_3_color_sunburst_1529_1_f7d86254e3271199d3594a39959a5720.jpg"
  },
  {
    id: 13,
    nome: "Contrabaixo Jazz Bass 5 Cordas",
    categoria: "Contrabaixos",
    badge: "EM ALTA",
    preco: 2390,
    promo: true,
    img: "https://madeinbrazil.fbitsstatic.net/img/p/contrabaixo-fender-5c-player-plus-jazz-bass-v-fiesta-red-130216/343284-4.jpg?w=800&h=800&v=202610162049"
  },
  {
    id: 14,
    nome: "Violão Clássico Nylon Acústico",
    categoria: "Violão",
    badge: "OFERTA",
    preco: 890,
    promo: true,
    img: "https://www.supersonora.com.br/cdn/shop/files/E4zQ93.jpg?v=1782327452"
  },
  {
    id: 15,
    nome: "Pedal Delay & Reverb Digital",
    categoria: "Pedais",
    badge: null,
    preco: 680,
    promo: false,
    img: "https://cdn.shopify.com/s/files/1/0733/2816/5076/files/1---Desktop_e4a38a94-3ffd-4e80-82c2-88c37af08328.png?v=1749836784"
  },
  {
    id: 16,
    nome: "Guitarra Semi-Acústica Hollow",
    categoria: "Guitarras",
    badge: "SÉRIES BN",
    preco: 3190,
    promo: false,
    img: "https://cdn.awsli.com.br/1795/1795431/produto/262814129/guitarra-ibanez-as73-tcd-transparent-cherry-red---semi-hollow-1-x9f6l78lry.jpg"
  }
];

const listaCordas = [
  {
    id: 7,
    nome: "Encordoamento Guitarra .010 Níquel",
    categoria: "Acessórios",
    badge: null,
    preco: 65,
    promo: false,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB5oHn-iwi66zSMFoLJQk2d4og2Qa1qXrQAE8ayc-Ew3nv4OfKh9NGnig3&s=10"
  },
  {
    id: 8,
    nome: "Encordoamento Guitarra .009",
    categoria: "Acessórios",
    badge: "OFERTA",
    preco: 59,
    promo: true,
    img: "https://izzomusical.vtexassets.com/arquivos/ids/158122/ERNIE-BALL_12858_ENC.-009-042-P-GUITARRA-SUPER-SLINK-NIQUEL-P02223_01.jpg?v=637602295553200000"
  },
  {
    id: 9,
    nome: "Encordoamento Violão Aço .011",
    categoria: "Acessórios",
    badge: null,
    preco: 72,
    promo: false,
    img: "https://static.mundomax.com.br/produtos/31918/550/1.jpg"
  },
  {
    id: 10,
    nome: "Cabo P10 Blindado 4,5m",
    categoria: "Acessórios",
    badge: "OFERTA",
    preco: 119,
    promo: true,
    img: "https://madeinbrazil.fbitsstatic.net/img/p/cabo-p10-x-p10-boss-bic-15-reto-4-5-metros-129191/342252-6.jpg?w=800&h=800&v=202611010037"
  },
  {
    id: 11,
    nome: "Kit 50 Palhetas Variadas",
    categoria: "Acessórios",
    badge: null,
    preco: 35,
    promo: false,
    img: "https://m.media-amazon.com/images/I/71POj92o05L.jpg"
  },
  {
    id: 17,
    nome: "Afinador Cromático Clip Digital",
    categoria: "Acessórios",
    badge: "EM ALTA",
    preco: 85,
    promo: true,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEBr77m__wBz0p1pnXWKmEwGCrwYKfOOusp84vzhzLRw&s=10"
  },
  {
    id: 18,
    nome: "Capotraste Alumínio Preto",
    categoria: "Acessórios",
    badge: null,
    preco: 79,
    promo: false,
    img: "https://down-br.img.susercontent.com/file/sg-11134201-7rd3m-m72m6cgxm4jtd8"
  },
  {
    id: 19,
    nome: "Suporte Dobrável para Guitarra",
    categoria: "Acessórios",
    badge: "OFERTA",
    preco: 135,
    promo: true,
    img: "https://cdn.awsli.com.br/600x1000/177/177499/produto/261488599/s4---ask--4--ubzmws0zyu.jpg"
  },
  {
    id: 20,
    nome: "Encordoamento Contrabaixo 4C .045",
    categoria: "Acessórios",
    badge: null,
    preco: 165,
    promo: false,
    img: "https://www.groover.com.br/lojas/00016379/prod/NIG-N740PG-1.jpg"
  },
  {
    id: 21,
    nome: "Fonte Estabilizada 9V para Pedais",
    categoria: "Acessórios",
    badge: "OFERTA",
    preco: 195,
    promo: true,
    img: "https://http2.mlstatic.com/D_NQ_NP_651124-MLB54932564073_042023-O.webp"
  }
  
];


const todosProdutos = [...listaDestaques, ...listaCordas];

let categoriaAtiva = "Todos";
let termoBusca = "";
let slideBanner = 0;
let carrinho = JSON.parse(localStorage.getItem("bn_cart_solar")) || [];

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function carregarProdutos(produtos, idContainer) {
  const container = document.getElementById(idContainer);
  if (!produtos.length) {
    container.innerHTML = `<p class="empty-msg">Nenhum produto encontrado.</p>`;
    return;
  }

  container.innerHTML = produtos.map((prod) => `
    <div class="product-card">
      ${prod.badge ? `<span class="product-badge">${prod.badge}</span>` : ""}
      <img src="${prod.img}" alt="${prod.nome}">
      <span class="product-cat">${prod.categoria}</span>
      <p class="product-name">${prod.nome}</p>
      <p class="product-price">${formatarPreco(prod.preco)}</p>
      <button type="button" class="add-btn" onclick="adicionarCarrinho(${prod.id})">Carrinho + </button>
    </div>
  `).join("");
}

function scrollSection(idContainer, direcao) {
  const container = document.getElementById(idContainer);
  container.scrollLeft += direcao * 260;
}

// Carrossel de banners
const track = document.getElementById("bannerTrack");
const totalSlides = track.children.length;
const dotsBox = document.getElementById("bannerDots");

dotsBox.innerHTML = Array.from({ length: totalSlides }, (_, i) =>
  `<button type="button" class="banner-dot ${i === 0 ? "active" : ""}" onclick="irSlide(${i})"></button>`
).join("");

function irSlide(index) {
  slideBanner = (index + totalSlides) % totalSlides;
  track.style.transform = `translateX(-${slideBanner * 100}%)`;
  document.querySelectorAll(".banner-dot").forEach((d, i) => {
    d.classList.toggle("active", i === slideBanner);
  });
}

document.getElementById("bannerPrev").onclick = () => irSlide(slideBanner - 1);
document.getElementById("bannerNext").onclick = () => irSlide(slideBanner + 1);
setInterval(() => irSlide(slideBanner + 1), 6000);

// Filtros, busca e categorias
function atualizarProdutos() {
  const precoMax = Number(document.getElementById("priceFilter").value);
  const ordem = document.getElementById("sortFilter").value;
  const busca = termoBusca.trim().toLowerCase();

  const filtrarItem = (p) => {
    const bateCat =
      categoriaAtiva === "Todos" ||
      (categoriaAtiva === "Promoções" ? p.promo : p.categoria === categoriaAtiva);
    const batePreco = p.preco <= precoMax;
    const bateBusca = !busca || p.nome.toLowerCase().includes(busca) || p.categoria.toLowerCase().includes(busca);
    return bateCat && batePreco && bateBusca;
  };

  const ordenarLista = (lista) => {
    const copia = [...lista];
    if (ordem === "menor") copia.sort((a, b) => a.preco - b.preco);
    if (ordem === "maior") copia.sort((a, b) => b.preco - a.preco);
    if (ordem === "az") copia.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    return copia;
  };

  document.getElementById("tituloDestaque").textContent =
    categoriaAtiva === "Todos" ? "Produtos em destaque" : categoriaAtiva;

  const baseDestaques =
    categoriaAtiva !== "Todos" && categoriaAtiva !== "Acessórios" && categoriaAtiva !== "Promoções"
      ? todosProdutos
      : listaDestaques;

  const destaques = ordenarLista(baseDestaques.filter(filtrarItem));
  const cordas = ordenarLista(listaCordas.filter(filtrarItem));

  document.getElementById("contadorItens").textContent = `${destaques.length + cordas.length} ITEMS`;

  carregarProdutos(destaques, "destaque");
  carregarProdutos(cordas, "cordas");
}

function selecionarCategoria(cat) {
  categoriaAtiva = cat;
  document.querySelectorAll("#navCategories a").forEach((a) => {
    a.classList.toggle("active", a.dataset.cat === cat);
  });

  const hero = document.querySelector(".hero-section");
  const loja = document.getElementById("lojaContent");
  const sobre = document.getElementById("viewSobre");

  if (cat === "Sobre nós") {
    hero.hidden = true;
    loja.hidden = true;
    sobre.hidden = false;
  } else {
    hero.hidden = false;
    loja.hidden = false;
    sobre.hidden = true;
    atualizarProdutos();
  }
}

document.querySelectorAll("#navCategories a").forEach((link) => {
  link.onclick = (e) => {
    e.preventDefault();
    selecionarCategoria(link.dataset.cat);
  };
});

document.getElementById("voltarLoja").onclick = () => {
  selecionarCategoria("Todos");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

document.getElementById("logoHome").onclick = (e) => {
  e.preventDefault();
  document.getElementById("clearFilterBtn").click();
};

const searchInput = document.getElementById("searchInput");
searchInput.oninput = () => {
  termoBusca = searchInput.value;
  if (categoriaAtiva === "Sobre nós") selecionarCategoria("Todos");
  atualizarProdutos();
};
document.getElementById("searchBtn").onclick = () => {
  termoBusca = searchInput.value;
  if (categoriaAtiva === "Sobre nós") selecionarCategoria("Todos");
  atualizarProdutos();
};

document.getElementById("priceFilter").onchange = atualizarProdutos;
document.getElementById("sortFilter").onchange = atualizarProdutos;
document.getElementById("clearFilterBtn").onclick = () => {
  categoriaAtiva = "Todos";
  termoBusca = "";
  searchInput.value = "";
  document.getElementById("priceFilter").value = "99999";
  document.getElementById("sortFilter").value = "padrao";
  selecionarCategoria("Todos");
};

// Carrinho
function salvarCarrinho() {
  localStorage.setItem("bn_cart_solar", JSON.stringify(carrinho));
  renderCarrinho();
}

function adicionarCarrinho(id) {
  const item = carrinho.find((c) => c.id === id);
  if (item) item.qtd++;
  else carrinho.push({ id, qtd: 1 });
  document.getElementById("cartMsg").textContent = "";
  salvarCarrinho();
}

function mudarQtd(id, delta) {
  const item = carrinho.find((c) => c.id === id);
  if (!item) return;
  item.qtd += delta;
  if (item.qtd <= 0) carrinho = carrinho.filter((c) => c.id !== id);
  salvarCarrinho();
}

function renderCarrinho() {
  const lista = document.getElementById("cartItems");
  let totalItens = 0;
  let totalValor = 0;

  if (!carrinho.length) {
    lista.innerHTML = `<p class="empty-msg">Seu carrinho está vazio.</p>`;
  } else {
    lista.innerHTML = carrinho.map((item) => {
      const prod = todosProdutos.find((p) => p.id === item.id);
      if (!prod) return "";
      totalItens += item.qtd;
      totalValor += prod.preco * item.qtd;
      return `
        <div class="cart-item">
          <img src="${prod.img}" alt="${prod.nome}">
          <div class="cart-item-info">
            <div>${prod.nome}</div>
            <strong>${formatarPreco(prod.preco * item.qtd)}</strong>
            <div class="cart-qty">
              <button type="button" onclick="mudarQtd(${prod.id}, -1)">-</button>
              <span>${item.qtd}</span>
              <button type="button" onclick="mudarQtd(${prod.id}, 1)">+</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  document.getElementById("cartCount").textContent = totalItens;
  document.getElementById("cartTotal").textContent = formatarPreco(totalValor);
}

const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
document.getElementById("cartOpenBtn").onclick = () => {
  cartDrawer.classList.add("open");
  cartBackdrop.hidden = false;
};
document.getElementById("cartCloseBtn").onclick = cartBackdrop.onclick = () => {
  cartDrawer.classList.remove("open");
  cartBackdrop.hidden = true;
};
document.getElementById("checkoutBtn").onclick = () => {
  if (!carrinho.length) return;
  carrinho = [];
  salvarCarrinho();
  document.getElementById("cartMsg").textContent = "Compra concluída!";
};

// Modal de cadastro
const registerModal = document.getElementById("registerModal");
const modalBackdrop = document.getElementById("modalBackdrop");
document.getElementById("registerBtn").onclick = () => {
  registerModal.hidden = false;
  modalBackdrop.hidden = false;
};
document.getElementById("closeModalBtn").onclick = modalBackdrop.onclick = () => {
  registerModal.hidden = true;
  modalBackdrop.hidden = true;
};
document.getElementById("registerForm").onsubmit = (e) => {
  e.preventDefault();
  const nome = document.getElementById("regName").value.trim();
  const senha = document.getElementById("regPass").value;
  const confirmarSenha = document.getElementById("regConfirmPass").value;
  const msg = document.getElementById("regMsg");

  if (senha !== confirmarSenha) {
    msg.style.color = "#e05656";
    msg.textContent = "As senhas não coincidem!";
    return;
  }

  msg.style.color = "#67c283";
  msg.textContent = `Cadastro realizado, ${nome}!`;
  e.target.reset();
};
// Formulário de contato
document.getElementById("formContato").onsubmit = (e) => {
  e.preventDefault();
  const nome = document.getElementById("cNome").value.trim();
  document.getElementById("cOk").textContent = `Mensagem enviada, ${nome}! Entraremos em contato.`;
  e.target.reset();
};

window.onload = () => {
  atualizarProdutos();
  renderCarrinho();
};