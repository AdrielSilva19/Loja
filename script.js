// Miss Enxovais - Produtos (Cama, Mesa e Banho)
const produtos = [
  // Cama
  { id: 1, nome: 'Jogo de cama queen algodão', categoria: 'cama', preco: 349.9, precoAntigo: 429.9, icone: 'fa-bed', badge: 'Oferta' },
  { id: 2, nome: 'Edredom casal inverno', categoria: 'cama', preco: 279.9, precoAntigo: null, icone: 'fa-bed', badge: null },
  { id: 3, nome: 'Lençol de malha casal', categoria: 'cama', preco: 89.9, precoAntigo: 119.9, icone: 'fa-bed', badge: null },
  { id: 4, nome: 'Colcha patchwork king', categoria: 'cama', preco: 429.9, precoAntigo: null, icone: 'fa-couch', badge: 'Novidade' },
  { id: 5, nome: 'Travesseiro ortopédico', categoria: 'cama', preco: 159.9, precoAntigo: null, icone: 'fa-bed', badge: null },
  { id: 6, nome: 'Conjunto infantil 3 peças', categoria: 'cama', preco: 199.9, precoAntigo: 249.9, icone: 'fa-bed', badge: null },
  // Mesa
  { id: 7, nome: 'Toalha de mesa retangular', categoria: 'mesa', preco: 129.9, precoAntigo: null, icone: 'fa-utensils', badge: null },
  { id: 8, nome: 'Jogo americano 4 peças', categoria: 'mesa', preco: 79.9, precoAntigo: 99.9, icone: 'fa-utensils', badge: 'Oferta' },
  { id: 9, nome: 'Runner para mesa 2m', categoria: 'mesa', preco: 69.9, precoAntigo: null, icone: 'fa-border-all', badge: null },
  { id: 10, nome: 'Guardanapos de linho', categoria: 'mesa', preco: 49.9, precoAntigo: null, icone: 'fa-square', badge: null },
  { id: 11, nome: 'Toalha redonda festa', categoria: 'mesa', preco: 89.9, precoAntigo: null, icone: 'fa-utensils', badge: null },
  { id: 12, nome: 'Kit mesa 6 lugares', categoria: 'mesa', preco: 299.9, precoAntigo: 359.9, icone: 'fa-utensils', badge: null },
  // Banho
  { id: 13, nome: 'Toalha de banho felpuda', categoria: 'banho', preco: 79.9, precoAntigo: null, icone: 'fa-bath', badge: null },
  { id: 14, nome: 'Jogo toalhas 4 peças', categoria: 'banho', preco: 189.9, precoAntigo: 229.9, icone: 'fa-bath', badge: 'Oferta' },
  { id: 15, nome: 'Roupão de banho', categoria: 'banho', preco: 149.9, precoAntigo: null, icone: 'fa-tshirt', badge: null },
  { id: 16, nome: 'Tapete banheiro antiderrapante', categoria: 'banho', preco: 59.9, precoAntigo: null, icone: 'fa-square', badge: null },
  { id: 17, nome: 'Toalha de rosto premium', categoria: 'banho', preco: 39.9, precoAntigo: null, icone: 'fa-bath', badge: null },
  { id: 18, nome: 'Kit banho completo 6 peças', categoria: 'banho', preco: 279.9, precoAntigo: 329.9, icone: 'fa-bath', badge: 'Novidade' },
];

let carrinho = [];
let filtroAtual = 'todos';

function formatarPreco(valor) {
  return valor.toFixed(2).replace('.', ',');
}

function renderizarProdutos(lista = produtos) {
  const grid = document.getElementById('produtosGrid');
  if (!grid) return;
  grid.innerHTML = lista.map(p => `
    <article class="produto-card" data-categoria="${p.categoria}">
      <div class="produto-img ${p.categoria}">
        ${p.badge ? `<span class="produto-badge">${p.badge}</span>` : ''}
        <i class="fas ${p.icone}"></i>
      </div>
      <div class="produto-info">
        <span class="produto-categoria">${p.categoria}</span>
        <h3 class="produto-nome">${p.nome}</h3>
        <div class="produto-preco">
          R$ ${formatarPreco(p.preco)}
          ${p.precoAntigo ? `<span class="antigo">R$ ${formatarPreco(p.precoAntigo)}</span>` : ''}
        </div>
        <button class="add-to-cart" onclick="adicionarAoCarrinho(${p.id})">Adicionar ao carrinho</button>
      </div>
    </article>
  `).join('');
}

function filtrarProdutos(categoria) {
  filtroAtual = categoria;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === categoria);
  });
  const lista = categoria === 'todos'
    ? produtos
    : produtos.filter(p => p.categoria === categoria);
  renderizarProdutos(lista);
}

function adicionarAoCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  if (!produto) return;
  const item = carrinho.find(i => i.id === id);
  if (item) item.quantidade++;
  else carrinho.push({ ...produto, quantidade: 1 });
  atualizarCarrinho();
  toggleCart();
}

function removerDoCarrinho(id) {
  carrinho = carrinho.filter(i => i.id !== id);
  atualizarCarrinho();
}

function alterarQuantidade(id, delta) {
  const item = carrinho.find(i => i.id === id);
  if (!item) return;
  item.quantidade += delta;
  if (item.quantidade < 1) removerDoCarrinho(id);
  else atualizarCarrinho();
}

function atualizarCarrinho() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  if (!countEl || !itemsEl || !totalEl) return;

  const total = carrinho.reduce((acc, i) => acc + i.preco * i.quantidade, 0);
  countEl.textContent = carrinho.reduce((acc, i) => acc + i.quantidade, 0);
  totalEl.textContent = formatarPreco(total);

  if (carrinho.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Seu carrinho está vazio.</p>';
    return;
  }

  itemsEl.innerHTML = carrinho.map(i => `
    <div class="cart-item">
      <div class="cart-item-img ${i.categoria}"><i class="fas ${i.icone}"></i></div>
      <div class="cart-item-info">
        <div class="cart-item-nome">${i.nome}</div>
        <div class="cart-item-preco">R$ ${formatarPreco(i.preco)} × ${i.quantidade}</div>
        <div class="cart-item-controles">
          <button class="qty-btn" onclick="alterarQuantidade(${i.id}, -1)">−</button>
          <span class="qty-num">${i.quantidade}</span>
          <button class="qty-btn" onclick="alterarQuantidade(${i.id}, 1)">+</button>
          <button class="remove-item" onclick="removerDoCarrinho(${i.id})">Remover</button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('active');
  document.getElementById('cartOverlay').classList.toggle('active');
}

function checkout() {
  if (carrinho.length === 0) {
    alert('Adicione itens ao carrinho antes de finalizar.');
    return;
  }
  alert('Obrigada pela preferência! Em uma loja real, você seria redirecionada ao pagamento.');
  carrinho = [];
  atualizarCarrinho();
  toggleCart();
}

function enviarContato(e) {
  e.preventDefault();
  alert('Mensagem enviada! Entraremos em contato em breve.');
  e.target.reset();
  return false;
}

// Filtro por busca
document.addEventListener('DOMContentLoaded', () => {
  renderizarProdutos();
  atualizarCarrinho();

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => filtrarProdutos(btn.dataset.filter));
  });

  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const cat = card.dataset.categoria;
      if (cat) {
        e.preventDefault();
        filtrarProdutos(cat);
        document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      let lista = filtroAtual === 'todos' ? produtos : produtos.filter(p => p.categoria === filtroAtual);
      if (q) lista = lista.filter(p => p.nome.toLowerCase().includes(q));
      renderizarProdutos(lista);
    });
  }
});
