// 1. Controle do menu mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("ativo");
  });

  // Fecha o menu mobile ao clicar em algum link
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("ativo");
    });
  });
}

// 2. Formulário integrado ao WhatsApp
const formAgendamento = document.getElementById("formAgendamento");

if (formAgendamento) {
  formAgendamento.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nomeInput = document.getElementById("nomePaciente");
    const nome = nomeInput ? nomeInput.value.trim() : "";
    const tratamento = document.getElementById("tratamentoDesejado").value;
    const periodo = document.getElementById("periodoPreferencia").value;

    if (!nome) {
      if (nomeInput) nomeInput.focus();
      return;
    }

    const telefoneClinica = "5511987654321";
    const mensagem = `Olá! Meu nome é *${nome}*. Gostaria de agendar uma avaliação para *${tratamento}* no período da *${periodo}*.`;
    const urlWhatsApp = `https://wa.me/${telefoneClinica}?text=${encodeURIComponent(mensagem)}`;

    window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
  });
}

// 3. Controle do FAQ (Acordeão)
const faqItens = document.querySelectorAll(".faq-item");

faqItens.forEach(function (item) {
  const botao = item.querySelector(".faq-pergunta");

  if (botao) {
    botao.addEventListener("click", function () {
      faqItens.forEach(function (outroItem) {
        if (outroItem !== item) {
          outroItem.classList.remove("ativo");
        }
      });

      item.classList.toggle("ativo");
    });
  }
});