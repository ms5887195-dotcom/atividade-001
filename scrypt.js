const formulario = document.querySelector('#meu-formulario');

function validarFormulario(event) {
    event.preventDefault();

    const nome = document.querySelector('#nome').value.trim();
    const email = document.querySelector('#email').value.trim();
    const mensagem = document.querySelector('#mensagem').value.trim();

    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos do formulário.');
    } else {
        alert('Mensagem enviada com sucesso!');
        formulario.reset();
    }
}
formulario.addEventListener('submit', validarFormulario);

document.addEventListener("DOMContentLoaded", () => {

const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

toggleBtn.textContent = "☀️";

toggleBtn.addEventListener("click", () => {
    body.classList.toggle("light-theme");

    if (body.classList.contains("light-theme")) {
        toggleBtn.textContent = "🌙"; // agora está claro
    } else {
        toggleBtn.textContent = "☀️"; // agora está escuro
    }
});

    const projetos = [
{
    titulo: "Projeto 1: Site de Portfólio",
    descricao: "Desenvolvi este site de portfólio para mostrar meus projetos e habilidades. usando HTML<CSS e JavaScript.",
    link: "https://github.com/naiaracggoncalves-coder1"
},
{
    titulo: "Projeto 2: Aplicativo de Tarefas",
    descricao: "Estou fazendo um prototipo navegável de um site de vendas 100% online, com pesquisa de satisfação e foco em pesquisas de melhor preço.",
    link: "https://github.com/naiaracggoncalves-coder"
},
    ];

    function renderizarProjetos() {
        const container = document.querySelector('.projetos-container');

        container.innerHTML = "";

        projetos.forEach(projeto => {
            const cardHTML = `
            <article class="card-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <a href="${projeto.link}" target="_blank">Ver Projeto no GitHub</a>
            </article>
            `;
        container.innerHTML += cardHTML;
        });
    }

renderizarProjetos();
});