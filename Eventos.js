// 1. Evento: DOMContentLoaded (Garante que o HTML carregou antes de rodar o script)
document.addEventListener('DOMContentLoaded', () => {
    console.log("O DOM foi totalmente carregado! Pronto para aplicar os eventos.");

    // Selecionando os elementos que vamos usar
    const campoNome = document.getElementById('nome'); // Substitua pelo ID real do input de nome se for diferente
    const botaoEnviar = document.querySelector('button[type="submit"]');
    const formulario = document.querySelector('form');

    // 2. Evento: focus (Acontece quando o usuário clica no campo de texto para digitar)
    if (campoNome) {
        campoNome.addEventListener('focus', () => {
            // Muda o fundo do campo para dar um feedback visual ao usuário
            campoNome.style.backgroundColor = '#fff9c4'; // Amarelo bem claro (cor da seleção!)
        });

        // Evento complementar (Opcional): blur para voltar a cor normal ao sair do campo
        campoNome.addEventListener('blur', () => {
            campoNome.style.backgroundColor = '';
        });
    }

    // 3. Evento: mouseenter (Acontece quando o ponteiro do mouse passa por cima do botão)
    if (botaoEnviar) {
        botaoEnviar.addEventListener('mouseenter', () => {
            // Altera o estilo do botão temporariamente (ex: uma transição de cor)
            botaoEnviar.style.cursor = 'pointer';
            botaoEnviar.style.transform = 'scale(1.05)';
            botaoEnviar.style.transition = 'all 0.2s';
        });

        botaoEnviar.addEventListener('mouseleave', () => {
            botaoEnviar.style.transform = 'scale(1)';
        });
    }

    // 4. Evento: submit (Acontece quando o formulário é enviado)
    if (formulario) {
        formulario.addEventListener('submit', (evento) => {
            // Impede o recarregamento padrão da página para podermos testar
            evento.preventDefault(); 
            
            alert('Formulário enviado com sucesso! Vai Brasil! 🇧🇷');
        });
    }
});
