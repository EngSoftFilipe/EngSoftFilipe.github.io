document.documentElement.classList.replace("sem-js", "com-js");

// Ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Menu do celular
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(aberto));
    botaoMenu.setAttribute("aria-label", textos[idiomaAtual][aberto ? "aria.fecharMenu" : "aria.abrirMenu"]);
});

menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        menu.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", textos[idiomaAtual]["aria.abrirMenu"]);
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

// localStorage pode falhar (modo privado, bloqueio do navegador): nunca deixa o site quebrar
function lerPreferencia(chave) {
    try {
        return localStorage.getItem(chave);
    } catch (e) {
        return null;
    }
}

function salvarPreferencia(chave, valor) {
    try {
        localStorage.setItem(chave, valor);
    } catch (e) {}
}

// Tema claro e escuro
const botaoTema = document.querySelector(".tema-botao");

function aplicarTema(tema) {
    document.documentElement.dataset.tema = tema;
    const chave = tema === "escuro" ? "aria.temaClaro" : "aria.temaEscuro";
    botaoTema.setAttribute("aria-label", textos[idiomaAtual][chave]);
}

botaoTema.addEventListener("click", () => {
    const novoTema = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
    aplicarTema(novoTema);
    salvarPreferencia("tema", novoTema);
});

// Idioma PT / EN
// Os textos em português são lidos do próprio HTML; aqui ficam só as traduções em inglês
const textos = { pt: {}, en: {
    "meta.titulo": "Filipe Gabriel | Java Back-end Developer",
    "pular": "Skip to content",
    "aria.inicio": "Home",
    "aria.abrirMenu": "Open menu",
    "aria.fecharMenu": "Close menu",
    "aria.secoes": "Sections",
    "aria.codigo": "Code snippet of a create endpoint",
    "aria.temaClaro": "Switch to light theme",
    "aria.temaEscuro": "Switch to dark theme",
    "aria.idioma": "Language",
    "menu.sobre": "About",
    "menu.stack": "Stack",
    "menu.trajetoria": "Journey",
    "menu.projetos": "Projects",
    "menu.certificacoes": "Certifications",
    "menu.contato": "Contact",
    "hero.rotulo": "// java back-end developer",
    "hero.titulo": "\"Understand the why before writing code.\"",
    "hero.intro": "I'm Filipe, a Software Engineering student. I build REST APIs with Java and Spring Boot, with clear business rules, unit tests with JUnit, database versioning with Flyway and errors that respond with the right status code.",
    "hero.verProjetos": "See projects",
    "hero.contato": "Get in touch",
    "hero.curriculo": "Resume (PDF, PT)",
    "codigo.c1": "// Duplicate ISBN?",
    "codigo.c2": "with a clear message,",
    "codigo.c3": "// never a generic",
    "codigo.c4": "error.",
    "sobre.rotulo": "// about",
    "sobre.titulo": "Before code, I was already automating whatever I could.",
    "sobre.p1": "While working as a stock clerk, I built a spreadsheet on my own to track product expiration dates. That's when I realized I enjoyed solving problems with tools, not just carrying out tasks. Today I study Software Engineering and my focus is back-end development with Java.",
    "sobre.p2": "I keep public notes on GitHub of everything I learn and write about what I discover along the way, mistakes included.",
    "sobre.h1": "Code someone else can understand",
    "sobre.t1": "Clear names, code in English and commits following Conventional Commits.",
    "sobre.h2": "One responsibility per layer",
    "sobre.t2": "The controller receives, the service decides, the repository persists and the handler translates errors.",
    "sobre.h3": "Security from the start",
    "sobre.t3": "DTOs against mass assignment, credentials out of the code and no internal details leaking in errors.",
    "stack.rotulo": "// stack",
    "stack.titulo": "The tools I use every day.",
    "stack.backend": "Back-end",
    "stack.banco": "Databases",
    "stack.testes": "Testing and quality",
    "stack.infra": "Infra and tools",
    "stack.frontend": "Front-end",
    "stack.apis": "REST APIs",
    "traj.rotulo": "// journey",
    "traj.titulo": "My professional journey.",
    "traj.q1": "2025 – present",
    "traj.h1": "Software Engineering",
    "traj.t1": "Currently in the 4th of 8 semesters, expected to graduate in 2028.",
    "traj.h2": "Junior Machine Operator / Checker",
    "traj.t2": "Checked over 50 pallets per shift and built cargo control spreadsheets to support the outbound records.",
    "traj.h4": "Self-employed Salesperson",
    "traj.onde4": "Self-employed",
    "traj.t4": "Sold popsicles on the beach. Approaching strangers every day helped me overcome shyness and test sales pitches and techniques in practice.",
    "traj.h3": "Stock Clerk",
    "traj.t3": "In charge of the beverages section. On my own initiative, I automated product expiration tracking in a spreadsheet.",
    "proj.rotulo": "// projects",
    "proj.titulo": "What I've built.",
    "proj.selo": "Course project",
    "proj.construcao": "In progress",
    "proj.pessoal": "Personal project",
    "proj.verGithub": "View on GitHub",
    "proj.biblioteca": "Library API",
    "proj.bibliotecaTexto": "REST API for authors and books with DTOs, search filters and entity relationships. Business rules with custom exceptions, a global handler that maps each error to the right status (404, 409, 422) and a Flyway-versioned database running on Docker Compose.",
    "proj.productsTexto": "Product CRUD with search by name, proper HTTP status codes and integration tests covering every operation. Database credentials kept out of version control.",
    "proj.campo": "Minesweeper",
    "proj.campoTexto": "Terminal game organized in MVC, with custom exceptions, Stream API, lambdas and unit tests.",
    "proj.studyTexto": "App to log study sessions and see the monthly summary. Personal project built from scratch: API contract first, one branch and one pull request per feature.",
    "cert.rotulo": "// certifications",
    "cert.titulo": "Completed courses.",
    "cert.c1": "Cod3r, on Udemy. 77 hours, completed in October 2026.",
    "cert.h2": "Itaú Bootcamp: Java with Artificial Intelligence",
    "cert.c2": "Itaú and DIO. 45 hours, completed in November 2026.",
    "cert.h3": "Git and GitHub from basic to advanced",
    "cert.c3": "Hora de Codar, on Udemy. 9.5 hours, completed in December 2026.",
    "cert.ver": "View credential",
    "cert.nota": "In progress: Spring Boot Expert (JPA, REST, JWT, OAuth2, Docker and AWS).",
    "contato.rotulo": "// contact",
    "contato.titulo": "Want to talk about Java, APIs or a project?",
    "contato.intro": "The fastest way is LinkedIn. All my code is on GitHub.",
    "contato.linkedin": "Message me on LinkedIn",
    "contato.github": "View GitHub",
    "rodape.feito": "Built with HTML, CSS and JavaScript.",
    "rodape.topo": "Back to top"
} };

// Guarda o texto original (português) de cada elemento antes da primeira troca
document.querySelectorAll("[data-i18n]").forEach((el) => {
    textos.pt[el.dataset.i18n] = el.textContent.trim().replace(/\s+/g, " ");
});
document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    textos.pt[el.dataset.i18nAria] = el.getAttribute("aria-label");
});
textos.pt["aria.fecharMenu"] = "Fechar menu";
textos.pt["aria.temaClaro"] = "Ativar tema claro";
textos.pt["aria.temaEscuro"] = "Ativar tema escuro";
textos.pt["aria.idioma"] = "Idioma";

let idiomaAtual = "pt";
const botoesIdioma = document.querySelectorAll(".idioma-opcao");

function aplicarIdioma(idioma) {
    idiomaAtual = idioma;
    const dicionario = textos[idioma];

    // textContent (e não innerHTML) evita injeção de HTML
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const texto = dicionario[el.dataset.i18n];
        if (texto) el.textContent = texto;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const texto = dicionario[el.dataset.i18nAria];
        if (texto) el.setAttribute("aria-label", texto);
    });

    document.documentElement.lang = idioma === "en" ? "en" : "pt-BR";
    document.querySelector(".idioma").setAttribute("aria-label", dicionario["aria.idioma"]);
    botoesIdioma.forEach((botao) => {
        botao.setAttribute("aria-pressed", String(botao.dataset.idioma === idioma));
    });
    aplicarTema(document.documentElement.dataset.tema);
}

botoesIdioma.forEach((botao) => {
    botao.addEventListener("click", () => {
        aplicarIdioma(botao.dataset.idioma);
        salvarPreferencia("idioma", botao.dataset.idioma);
    });
});

// Ao abrir o site, aplica o idioma salvo (ou português)
aplicarIdioma(lerPreferencia("idioma") === "en" ? "en" : "pt");