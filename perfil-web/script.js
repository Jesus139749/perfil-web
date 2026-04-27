const botaoTema = document.createElement("button");
botaoTema.textContent="Modo Escuro";
document.querySelector(".cabecalho").appendChild(botaoTema);

if (localStorage.getItem("tema") === "dark") {
    document.body.classList.add("dark");
    botaoTema.textContent = "Modo Claro";
}
botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("tema", "dark");
        botaoTema.textContent = "Modo Claro";
    } else {
        localStorage.setItem("tema", "light");
        botaoTema.textContent = "Modo Escuro";
    }
});
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();
       document.querySelectorAll(".erro").forEach(el => el.remove());

    let valido = true;

    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const mensagem = document.getElementById("mensagem");
        if (nome.value.trim().length < 3) {
        mostrarErro(nome, "Nome deve ter pelo menos 3 caracteres");
        valido = false;
    }
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email.value)) {
        mostrarErro(email, "Email inválido");
        valido = false;
    }
    if (mensagem.value.trim() === "") {
        mostrarErro(mensagem, "Digite uma mensagem");
        valido = false;
    }
  if (valido) {
        alert("Mensagem enviada com sucesso!");
        form.reset();
        contador.textContent = "0 / 300 caracteres";
    }
});

function mostrarErro(campo, texto) {
    const erro = document.createElement("small");
    erro.textContent = texto;
    erro.classList.add("erro");
    erro.style.color = "red";

    campo.parentNode.insertBefore(erro, campo.nextSibling);
}
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        // remove ativo de todos
        cards.forEach(c => c.classList.remove("ativo"));

        // adiciona no clicado
        card.classList.add("ativo");
    });
});
const textarea = document.getElementById("mensagem");

const contador = document.createElement("p");
contador.textContent = "0 / 300 caracteres";
textarea.parentNode.appendChild(contador);


textarea.addEventListener("input", () => {
    const tamanho = textarea.value.length;

    contador.textContent = `${tamanho} / 300 caracteres`;

    if (tamanho >= 300) {
        contador.style.color = "red";
    } else {
        contador.style.color = "black";
    }
});