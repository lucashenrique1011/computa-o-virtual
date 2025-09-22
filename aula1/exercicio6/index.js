// A 'main()' só deve ser executada quando tudo estiver carregado
window.onload = main;
function main() {
    const canvas = document.getElementById('meucanvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        console.error("Não consegui abrir o contexto 2d para o Canvas 1.");
        return;
    }

    dimensaoGrade = 20;
    elementosParaDesenhar = 13000;

    desenharGradeAleatoria(ctx, canvas, dimensaoGrade, elementosParaDesenhar);
}

function desenharGradeAleatoria(ctx, canvas, dimensaoGrade, elementosParaDesenhar) {
    const tamanhoCelulaX = canvas.width / dimensaoGrade;
    const tamanhoCelulaY = canvas.height / dimensaoGrade;

    const desenhar = () => {
        for (let i = 0; i < elementosParaDesenhar; i++) {

            const linha = Math.floor(Math.random() * dimensaoGrade);
            const coluna = Math.floor(Math.random() * dimensaoGrade);

            const x = coluna * tamanhoCelulaX;
            const y = linha * tamanhoCelulaY;

            const corAleatoria = getRandomColor();

            ctx.fillStyle = corAleatoria;
            ctx.fillRect(x, y, tamanhoCelulaX, tamanhoCelulaY);
        }
    }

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
