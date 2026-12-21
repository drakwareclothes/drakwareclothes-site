// Para trocar fotos ou nomes, edite esta lista.
const camisetas = [
  {nome:"Preta Street", tipo:"basica", foto:"img/preta-street.jpg", cor:"#000"},
  {nome:"Branca Graffiti", tipo:"basica", foto:"img/branca-graffiti.jpg", cor:"#fff"},
  {nome:"Retrô Estátua", tipo:"avancada", foto:"img/retro-estatua.jpg", cor:"#d8c7a3"},
  {nome:"Preta Futurista", tipo:"avancada", foto:"img/preta-futurista.jpg", cor:"#14141c"},
  {nome:"Dragão Oriental", tipo:"avancada", foto:"img/dragao.jpg", cor:"#cdb98f"}
];
const grade = document.querySelector("#grade");
const dialogo = document.querySelector("#peca");
const copiar = document.querySelector("#copiar");
const status_ = document.querySelector("#status");
const tamanhos = document.querySelectorAll(".tamanhos button");
let peca, tamanho;

function mostrar(filtro) {
  grade.innerHTML = "";
  camisetas.filter(c => filtro === "todas" || c.tipo === filtro).forEach(c => {
    const item = document.createElement("button");
    item.className = "item";
    item.innerHTML = `<div class="foto"><img src="${c.foto}" alt="Camiseta ${c.nome}"></div><h3>${c.nome}</h3><span>Em breve</span>`;
    item.querySelector("img").onerror = e => {
      e.target.parentElement.innerHTML = `<div class="camisa" style="--cor:${c.cor}"></div>`;
    };
    item.onclick = () => abrir(c);
    grade.append(item);
  });
}
function abrir(c) {
  peca = c; tamanho = null;
  dialogo.querySelector("h3").textContent = c.nome;
  tamanhos.forEach(b => b.setAttribute("aria-pressed", "false"));
  copiar.disabled = true; status_.textContent = "";
  dialogo.showModal();
}
tamanhos.forEach(b => b.onclick = () => {
  tamanho = b.textContent; copiar.disabled = false;
  tamanhos.forEach(x => x.setAttribute("aria-pressed", x === b));
});
copiar.onclick = async () => {
  const msg = `Oi, DrakWare! Tenho interesse na camiseta ${peca.nome}, tamanho ${tamanho}.`;
  try {
    await navigator.clipboard.writeText(msg);
    status_.textContent = "Mensagem copiada. Agora é só colar na nossa DM.";
  } catch {
    status_.textContent = `Copie e mande na DM: ${msg}`;
  }
};
document.querySelectorAll(".filtros button").forEach(b => b.onclick = () => {
  document.querySelectorAll(".filtros button").forEach(x => x.setAttribute("aria-pressed", x === b));
  mostrar(b.dataset.f);
});
mostrar("todas");
