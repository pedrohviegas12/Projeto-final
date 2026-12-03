const emailContato = "pedrohviegas12@gmail.com";
const anoAtual = new Date().getFullYear();
document.querySelector("#ano").textContent = anoAtual;

document.querySelector("#form-contato").addEventListener("submit", (event) => {
  event.preventDefault();
  const formulario = event.currentTarget;
  const dados = new FormData(formulario);
  const assunto = `Solicitação de contato - ${dados.get("nome")}`;
  const mensagem = [
    `Nome: ${dados.get("nome")}`,
    `E-mail: ${dados.get("email")}`,
    `Serviço: ${dados.get("servico")}`,
    `Preferência de atendimento: ${dados.get("atendimento")}`,
    `Mensagem: ${dados.get("mensagem") || "Não informada"}`,
  ].join("\n");

  document.querySelector("#status-form").textContent =
    "Abrindo seu aplicativo de e-mail para enviar a solicitação.";
  window.location.href = `mailto:${emailContato}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(mensagem)}`;
});
