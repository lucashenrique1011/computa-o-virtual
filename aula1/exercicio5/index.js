// A 'main()' só deve ser executada quando tudo estiver carregado
window.onload = main;

// A função principal que executa toda a lógica
function main() {
    // VARIÁVEIS LOCAIS (declaradas dentro da função)
    let maxT = 300;
    let minT = 50;
    let maxL = 400;
    let minL = 0;

    const canvas = document.getElementById('meucanvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        console.error("Não consegui abrir o contexto 2d para o Canvas 1.");
        return;
    }

    let dimensaoGrade = 10;
    let elementosParaDesenhar = 50;

    clearLoopGradeAleatoria(ctx, canvas, dimensaoGrade, elementosParaDesenhar);
}

function clearLoopGradeAleatoria(ctx, canvas, dimensaoGrade, elementosParaDesenhar) {

    const tamanhoCelulaX = canvas.width / dimensaoGrade;
    const tamanhoCelulaY = canvas.height / dimensaoGrade;

    const desenhar = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < elementosParaDesenhar; i++) {
            const linha = Math.floor(Math.random() * dimensaoGrade);
            const coluna = Math.floor(Math.random() * dimensaoGrade);

            const x = coluna * tamanhoCelulaX;
            const y = linha * tamanhoCelulaY;

            const corAleatoria = getRandomColor();

            ctx.fillStyle = corAleatoria;
            ctx.fillRect(x, y, tamanhoCelulaX, tamanhoCelulaY);
        }
    };

    desenhar();

    setInterval(desenhar, 1000);
}

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
