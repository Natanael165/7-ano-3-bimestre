function falar() {
  const texto = "Bom dia, galera!";
  const boca = document.getElementById("boca");
  const balao = document.getElementById("balao");

  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = 'pt-BR';
  fala.pitch = 1.1;
  fala.rate = 1;

  fala.onstart = () => {
    boca.classList.add("animar");
    balao.style.display = "block";
  };

  fala.onend = () => {
    boca.classList.remove("animar");
    balao.style.display = "none";
  };

  speechSynthesis.speak(fala);
}
