document.addEventListener('DOMContentLoaded', () => {
    const btnGenerate = document.getElementById('btn-generate');
    const btnCopy = document.getElementById('btn-copy');
    const display = document.getElementById('cpf-display');
    const copyMessage = document.getElementById('copy-message');

    // Lógica Matemática do CPF
    function calculateDigit(base) {
        let sum = 0;
        let weight = base.length + 1;
        for (let i = 0; i < base.length; i++) {
            sum += base[i] * weight--;
        }
        const rest = sum % 11;
        return rest < 2 ? 0 : 11 - rest;
    }

    function generateFullCPF() {
        let cpfBase = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10));
        cpfBase.push(calculateDigit(cpfBase));
        cpfBase.push(calculateDigit(cpfBase));
        const cpfString = cpfBase.join('');
        return cpfString.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
    }

    // Evento Gerar
    btnGenerate.addEventListener('click', () => {
        display.innerText = generateFullCPF();
        copyMessage.classList.add('d-none'); // Esconde mensagem de cópia ao gerar novo
    });

    // Evento Copiar
    btnCopy.addEventListener('click', () => {
        const cpfValue = display.innerText;
        
        // API de Clipboard Moderna
        navigator.clipboard.writeText(cpfValue).then(() => {
            // Mostra aviso de sucesso
            copyMessage.classList.remove('d-none');
            
            // Esconde após 2 segundos
            setTimeout(() => {
                copyMessage.classList.add('d-none');
            }, 2000);
        });
    });
});