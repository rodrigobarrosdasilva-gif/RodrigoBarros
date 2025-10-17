// Seleciona o formulário e o elemento de mensagem
var form = document.getElementById('contact-form');
var message = document.getElementById('form-message');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // impede envio real

    // Captura valores digitados
    var nome = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var texto = document.getElementById('message').value.trim();
    
    // Validação dos campos
    if (nome === "") {
        message.style.display = "block";
        message.style.color = "red";
        message.textContent = "Por favor, digite seu nome.";
        return;
    }

    if (email === "") {
        message.style.display = "block";
        message.style.color = "red";
        message.textContent = "Por favor, digite seu e-mail.";
        return;
    }

    var padraoEmail =  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!padraoEmail.test(email)) {
        message.style.display = "block";
        message.style.color = "red";
        message.textContent = "Por favor, digite um e-mail válido.";
        return;
    }
    if (texto === "") {
        message.style.display = "block";
        message.style.color = "red";
        message.textContent = "Por favor, digite sua mensagem.";
        return;
    }

    // Simula envio com sucesso
    message.style.display = "block";
    message.style.color = "green";
    message.textContent = "E-mail enviado com sucesso!";

    // Limpa campos
    document.getElementById('name').value = "";
    document.getElementById('email').value = "";
    document.getElementById('message').value = "";
});