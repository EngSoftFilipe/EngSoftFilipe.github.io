document.documentElement.classList.replace("sem-js", "com-js");

// Ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Menu do celular
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(aberto));
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        menu.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    });
});

// Destaca no menu a seção que está na tela
const linksMenu = menu.querySelectorAll("a");
const secoes = document.querySelectorAll("main section[id]");

const observador = new IntersectionObserver(
    (entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                linksMenu.forEach((link) => {
                    link.classList.toggle("ativo", link.getAttribute("href") === "#" + entrada.target.id);
                });
            }
        });
    },
    { rootMargin: "-45% 0px -50% 0px" }
);

secoes.forEach((secao) => observador.observe(secao));

// Animação ao rolar: cada bloco aparece (fade + sobe um pouco) quando entra na tela
const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduzirMovimento) {
    // Blocos que aparecem um de cada vez dentro da mesma seção (efeito cascata)
    const grupos = [
        ".secao > .rotulo, .secao > h2, .sobre-texto, .contato-intro, .nota",
        ".principios li",
        ".stack-linha",
        ".projeto",
        ".linha-tempo li",
        ".certificados li",
        ".contato .hero-acoes"
    ];

    grupos.forEach((seletor) => {
        document.querySelectorAll(seletor).forEach((elemento) => {
            elemento.classList.add("revelar");
            // atraso pela posição entre os irmãos, limitado para não demorar demais
            const posicao = Array.from(elemento.parentElement.children).indexOf(elemento);
            elemento.style.transitionDelay = Math.min(posicao, 5) * 90 + "ms";
        });
    });

    const observadorRevelar = new IntersectionObserver(
        (entradas, obs) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");
                    obs.unobserve(entrada.target); // anima só na primeira vez
                }
            });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".revelar").forEach((el) => observadorRevelar.observe(el));
}

// Barra de progresso de leitura no topo
const barraProgresso = document.querySelector(".progresso");

window.addEventListener(
    "scroll",
    () => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        barraProgresso.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
    },
    { passive: true }
);
