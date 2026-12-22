// ===== EDITE AQUI: contatos, preços e produtos. Os preços são de EXEMPLO. =====
const WHATSAPP = "5519996476854", INSTAGRAM = "https://instagram.com/drakwareclothes";
const P = [
    { id: "preta", nome: "Classic Preta", preco: 89.9, tipos: ["basica"], desc: "Lettering universitário com coroa sobre preto. A assinatura da casa." },
    { id: "graffiti", nome: "Graffiti Branca", preco: 89.9, tipos: ["basica"], desc: "Logo em pichação sobre branco. Limpa e direta." },
    { id: "retro", nome: "Retrô Estátua", preco: 119.9, promo: 99.9, tipos: ["lancamento"], desc: "Arte clássica vendada de vermelho, em base bege." },
    { id: "futurista", nome: "Futurista Built Different", preco: 119.9, tipos: ["lancamento"], desc: "Órbitas, código de barras e lâminas cinzas sobre preto." },
    { id: "dragao", nome: "Dragão Oriental", preco: 129.9, tipos: ["lancamento"], desc: "Dragão subindo pela lateral, com selo vermelho e escrita japonesa." }
];
// Para marcar um modelo como oversized, acrescente "oversized" em tipos.
const $ = s => document.querySelector(s), app = $("#app");
const R = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const valor = p => p.promo || p.preco;
const preco = p => (p.promo ? `<s>${R(p.preco)}</s>` : "") + `<b>${R(valor(p))}</b>`;
const acha = id => P.find(p => p.id === id);
let cart = [];
try { cart = (JSON.parse(localStorage.getItem("drak")) || []).filter(i => acha(i.id)); } catch { }
function salva() { try { localStorage.setItem("drak", JSON.stringify(cart)); } catch { } $("#qtd").textContent = cart.reduce((n, i) => n + i.q, 0); }
const tamanhos = () => `<div class="linha tams">${["P", "M", "G", "GG"].map(t => `<button data-t="${t}" aria-pressed="false">${t}</button>`).join("")}</div>`;
const compra = p => `<div class="compra" data-id="${p.id}">${tamanhos()}<button class="btn add">Adicionar ao carrinho</button><p class="aviso" aria-live="polite"></p></div>`;
const card = (p, c) => `<article class="card">${p.promo ? '<span class="tag">OFERTA</span>' : p.tipos.includes("lancamento") ? '<span class="tag">LANÇAMENTO</span>' : ""}
<a href="#/p/${p.id}"><img src="img/${p.id}.jpg" alt="Camiseta ${p.nome}"></a><div><h3>${p.nome}</h3><p>${preco(p)}</p>${c ? compra(p) : `<a class="btn" href="#/p/${p.id}">Ver produto</a>`}</div></article>`;
const grade = l => l.length ? `<div class="grade">${l.map(p => card(p, 1)).join("")}</div>` : "<p>Ainda não temos peças nesta categoria. Em breve.</p>";
const filtros = [["todos", "Todos"], ["oversized", "Oversized"], ["basica", "Básicas"], ["lancamento", "Lançamentos"], ["promo", "Promoções"]];
const filtra = f => P.filter(p => f === "todos" || (f === "promo" ? p.promo : p.tipos.includes(f)));
const colecao = f => `<section><h2>Explore a DrakWare</h2><div class="linha">${filtros.map(([k, n]) => `<button class="filtro" data-f="${k}" aria-pressed="${k === f}">${n}</button>`).join("")}</div><div id="lista">${grade(filtra(f))}</div></section>`;
const drop = () => `<section class="drop duas"><a href="#/p/dragao"><img src="img/dragao.jpg" alt="Camiseta Dragão Oriental"></a><div><h2>Drop do Dragão</h2><p>夢を追え, “persiga o sonho”. A peça mais ousada da coleção.</p><p class="linha">${preco(acha("dragao"))}</p><a class="btn" href="#/p/dragao">Quero o dragão</a></div></section>`;
const home = () => `<section class="hero"><div><h1>Vista sua atitude.</h1><p>Wear your identity</p><a class="btn" href="#/camisetas">Explorar coleção</a></div><img src="img/homem.jpg" alt="Personagem da DrakWare, de boné vermelho"></section>
<div class="faixa" aria-hidden="true"><span>${"DREAM BIGGER. WEAR DRAKWARE. ♛ ".repeat(10)}</span></div>
<section><h2>Em destaque</h2><div class="trilho">${P.map(p => card(p)).join("")}</div><div class="linha"><button data-v="-1" aria-label="Anterior">←</button><button data-v="1" aria-label="Próximo">→</button></div></section>
${drop()}${colecao("todos")}<section><h2>Mais que roupa.<br>Uma identidade.</h2><p>A DrakWare é para quem não pede licença pra ser quem é. Da rua pro peito: coroa, atitude e estampa com história.</p></section>`;
const produto = p => `<section class="produto"><div><div class="zoom"><img src="img/${p.id}.jpg" alt="Camiseta ${p.nome}"></div><div class="linha"><button class="ver" data-z="0">Peça inteira</button><button class="ver" data-z="1">Detalhe da estampa</button></div></div>
<div><h2>${p.nome}</h2><p>${preco(p)}</p><p>${p.desc}</p><label class="linha">Quantidade <input id="quant" type="number" min="1" max="10" value="1"></label>${compra(p)}
<h3>Guia de medidas</h3><table><tr><th>Tam.</th><th>Largura</th><th>Altura</th></tr>${["P", "M", "G", "GG"].map(t => `<tr><td>${t}</td><td>a definir</td><td>a definir</td></tr>`).join("")}</table>
<p class="nota">Entrega: prazo e frete combinados no atendimento. Tecido: composição a confirmar. Cuidados: lavar do avesso, em água fria.</p></div></section>`;
function carrinho() {
    const total = cart.reduce((s, i) => s + valor(acha(i.id)) * i.q, 0);
    return `<section><h2>Seu carrinho</h2>${cart.map((i, n) => { const p = acha(i.id); return `<div class="item"><img src="img/${p.id}.jpg" alt=""><b>${p.nome}</b> tam. ${i.t}<input class="muda" data-n="${n}" type="number" min="1" value="${i.q}" aria-label="Quantidade">${R(valor(p) * i.q)}<button class="tira" data-n="${n}">Remover</button></div>` }).join("") || "<p>Seu carrinho está vazio.</p>"}
<p class="linha">Subtotal: ${R(total)}</p><h3>Total: ${R(total)}</h3><p class="nota">Frete não incluído.</p><div class="linha"><a class="btn" href="#/camisetas">Continuar comprando</a>${cart.length ? '<button class="btn" id="fim">Finalizar pelo WhatsApp</button>' : ""}</div></section>`;
}
const textos = {
    contato: ["Contato", "Chame a gente no WhatsApp ou no Instagram pelos links no rodapé."],
    privacidade: ["Privacidade", "Rascunho: o carrinho fica salvo só no seu navegador. Revise este texto antes de publicar."],
    trocas: ["Trocas e devoluções", "Rascunho: compras online têm 7 dias para arrependimento a partir do recebimento. Complete com suas regras de troca."],
    termos: ["Termos de uso", "Rascunho: pedidos são confirmados no atendimento. Complete antes de publicar."]
};
function rota() {
    const [, r = "", id] = location.hash.split("/");
    app.innerHTML = r === "p" && acha(id) ? produto(acha(id)) : r === "camisetas" ? colecao("todos") : r === "lancamentos" ? colecao("lancamento") : r === "promocoes" ? drop() + colecao("promo") : r === "carrinho" ? carrinho() : textos[r] ? `<section><h2>${textos[r][0]}</h2><p>${textos[r][1]}</p></section>` : home();
    $("nav").classList.remove("aberto"); scrollTo(0, 0);
}
document.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.id === "menu") $("nav").classList.toggle("aberto");
    if (b.dataset.v) $(".trilho").scrollBy({ left: b.dataset.v * 360, behavior: "smooth" });
    if (b.dataset.t) b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    if (b.dataset.f) { document.querySelectorAll(".filtro").forEach(x => x.setAttribute("aria-pressed", x === b)); $("#lista").innerHTML = grade(filtra(b.dataset.f)); }
    if (b.dataset.z) $(".zoom").classList.toggle("perto", b.dataset.z === "1");
    if (b.classList.contains("add")) {
        const box = b.closest(".compra"), t = box.querySelector("[aria-pressed=true]")?.dataset.t, aviso = box.querySelector(".aviso");
        if (!t) { aviso.textContent = "Escolha um tamanho."; return; }
        const q = Math.max(1, parseInt($("#quant")?.value) || 1), i = cart.find(x => x.id === box.dataset.id && x.t === t);
        i ? i.q += q : cart.push({ id: box.dataset.id, t, q }); salva(); aviso.textContent = "Adicionado ao carrinho.";
    }
    if (b.classList.contains("tira")) { cart.splice(b.dataset.n, 1); salva(); rota(); }
    if (b.id === "fim") open(`https://wa.me/${WHATSAPP}?text=` + encodeURIComponent("Oi, DrakWare! Quero pedir:\n" + cart.map(i => `${i.q}x ${acha(i.id).nome} (${i.t})`).join("\n")));
});
document.addEventListener("change", e => { if (e.target.classList.contains("muda")) { cart[e.target.dataset.n].q = Math.max(1, parseInt(e.target.value) || 1); salva(); rota(); } });
$("#ig").href = INSTAGRAM; $("#zap").href = "https://wa.me/" + WHATSAPP;
addEventListener("hashchange", rota); salva(); rota();
