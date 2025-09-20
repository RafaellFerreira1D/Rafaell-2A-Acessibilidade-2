// Script para acessibilidade (aumentar/diminuir fonte e alternar contraste)
document.addEventListener("DOMContentLoaded", () => {
  const btnAumentar = document.getElementById("aumentar-fonte");
  const btnDiminuir = document.getElementById("diminuir-fonte");
  const btnContraste = document.getElementById("alterna-contraste");
  const body = document.body;
  const galeria = document.getElementById("galeria");

  // Define fundo inicial (bege clarinho)
  body.style.backgroundColor = "#b1c5f4ff";
  body.style.color = "#333";

  // Pega o tamanho da fonte atual do body
  const getFontSize = () => parseFloat(window.getComputedStyle(body).fontSize);

  // Função que aplica o tamanho em todos os elementos de texto
  const aplicarTamanhoFonte = (novoTamanho) => {
    body.style.fontSize = novoTamanho + "px";
    document.querySelectorAll("h1,h2,h3,h4,h5,h6,p,a,button,label,input,textarea,li")
      .forEach(el => {
        el.style.fontSize = novoTamanho + "px";
      });
  };

  btnAumentar.addEventListener("click", () => {
    let tamanho = getFontSize();
    aplicarTamanhoFonte(tamanho + 2); // aumenta 2px
  });

  btnDiminuir.addEventListener("click", () => {
    let tamanho = getFontSize();
    if (tamanho > 8) aplicarTamanhoFonte(tamanho - 2); // mínimo 8px
  });

  btnContraste.addEventListener("click", () => {
    if (body.classList.contains("alto-contraste")) {
      // Volta pro fundo bege clarinho
      body.classList.remove("alto-contraste");
      body.style.backgroundColor = "#b1c5f4ff";
      body.style.color = "#333";
      galeria.style.color = "#333"; // mantém a cor padrão no reset
    } else {
      // Ativa contraste (cinza escuro + texto branco)
      body.classList.add("alto-contraste");
      body.style.backgroundColor = "#2f2f2f";
      body.style.color = "#ffffff";

      // Galeria com texto preto mesmo no contraste
      if (galeria) {
        galeria.style.color = "#000000";
      }
    }
  });
});
