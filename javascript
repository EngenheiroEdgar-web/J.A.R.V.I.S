btn.addEventListener('click', () => {
    // Configura a frase inicial
    const saudacao = new SpeechSynthesisUtterance("Seja bem vindo Engenheiro Edgar. Sistema online. Como posso ajudar?");
    saudacao.lang = 'pt-BR';
    saudacao.rate = 1.05;

    statusText.innerText = "J.A.R.V.I.S. está falando...";

    // O microfone só abre AUTOMATICAMENTE quando a fala terminar perfeitamente
    saudacao.onend = () => {
        statusText.innerText = "Escutando diretrizes...";
        recognition.start();
    };

    window.speechSynthesis.speak(saudacao);
});
