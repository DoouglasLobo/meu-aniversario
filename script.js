const contador = document.getElementById("contador");

const dataEvento = new Date("2026-03-28T19:00:00");

function atualizaContador() {
  const agora = new Date();
  const diferenca = dataEvento - agora;

  if (diferenca <= 0) {
    contador.innerHTML = "🎉 O evento já começou!";
    return;
  }

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
  const segundos = Math.floor((diferenca / 1000) % 60);

  contador.innerHTML = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
}

setInterval(atualizaContador, 1000);
atualizaContador();
