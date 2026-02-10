const input = document.getElementById("commandInput");
const output = document.getElementById("output");

let history = [];
let historyIndex = -1;

const files = {
  "about.txt": `
Desenvolvedor Full Stack em início de carreira, focado
em criar aplicações web funcionais, organizadas e seguras.
Experiência com APIs, banco de dados e automação.
  `,

  "skills.txt": `
Linguagens:
- Python
- JavaScript

Back-end:
- Node.js
- FastAPI
- Flask

Front-end:
- HTML
- CSS
- Tailwind
- React

Banco de Dados:
- PostgreSQL
- Supabase

Outros:
- Git
  `,

  "projects.txt": `
📁 Projetos
1) ICP Site
GitHub: https://github.com/matheuspsp24-rgb/icp-site
Descrição:Projeto front-end em React com Vite e Tailwind CSS, focado em performance, responsividade e boas práticas de organização e deploy.

2) Site cunhambebe
GitHub: https://github.com/matheuspsp24-rgb/cunhambebe
Descrição:Projeto front-end em React com Vite e Tailwind CSS, mostrando organização de código, responsividade e uso de ferramentas modernas de build.

3) vale-safety-intelligence
GitHub:https://github.com/matheuspsp24-rgb/vale-safety-intelligence
Descrição:Projeto full-stack de inteligência e automação de segurança operacional, que utiliza inteligência artificial para analisar informações de safety, identificar riscos e automatizar a geração de insights e planos de ação
  `
};

function print(text) {
  text.trim().split("\n").forEach(line => {
    const p = document.createElement("p");
    p.innerHTML = line;
    output.appendChild(p);
  });
  output.scrollTop = output.scrollHeight;
}

function prompt(command) {
  print(`<span class="prompt">matheus@portfolio:~$</span> ${command}`);
}

input.addEventListener("keydown", (e) => {
  // ENTER
  if (e.key === "Enter") {
    const command = input.value.trim();
    if (!command) return;

    history.push(command);
    historyIndex = history.length;

    prompt(command);

    if (command === "help") {
      print(`
Comandos disponíveis:
- ls
- cat about.txt
- cat skills.txt
- cat projects.txt
- man skills
- whoami
- pwd
- neofetch
- clear
      `);
    }

    else if (command === "ls") {
      print(Object.keys(files).join("    "));
    }

    else if (command.startsWith("cat ")) {
      const file = command.split(" ")[1];
      files[file]
        ? print(files[file])
        : print(`cat: ${file}: Arquivo não encontrado`);
    }

    else if (command === "man skills") {
      print(`
SKILLS — Manual do Desenvolvedor

Este portfólio demonstra conhecimento prático em:
- Back-end com APIs REST
- Integração com banco de dados
- Front-end responsivo
- Controle de versão com Git

Objetivo:
Atuar como Desenvolvedor Júnior, aprendendo boas
práticas e entregando valor real.
      `);
    }

    else if (command === "whoami") {
      print("matheus");
    }

    else if (command === "pwd") {
      print("/home/matheus/portfolio");
    }

    else if (command === "neofetch") {
      print(`
OS: Portfolio Linux
User: matheus
Shell: JavaScript
Editor: VS Code
Stack: Full Stack Júnior
      `);
    }

    else if (command === "clear") {
      output.innerHTML = "";
    }

    else {
      print("Comando não encontrado. Digite 'help'.");
    }

    input.value = "";
  }

  // HISTÓRICO ↑ ↓
  if (e.key === "ArrowUp") {
    if (historyIndex > 0) {
      historyIndex--;
      input.value = history[historyIndex];
    }
  }

  if (e.key === "ArrowDown") {
    if (historyIndex < history.length - 1) {
      historyIndex++;
      input.value = history[historyIndex];
    } else {
      input.value = "";
    }
  }
});
