// A 'main()' só deve ser executada quando tudo estiver carregado
window.onload = main;

function main() {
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

    for (let i = 0; i < 5; i++) {
        let aleatorioL = Math.floor(Math.random() * (maxL - minL + 1)) + minL;
        let aleatorioT = Math.floor(Math.random() * (maxL - minL + 1)) + minL;
        let aleatorioW = Math.floor(Math.random() * (maxT - minT + 1)) + minT;
        let aleatorioH = Math.floor(Math.random() * (maxT - minT + 1)) + minT;
        let cor = getRandomColor();
        desenheRect(ctx, cor, aleatorioL, aleatorioT, aleatorioW, aleatorioH);
    }
}

function desenheRect(ctx, cor, left, top, width, height) {
    console.log("Desenhando retângulo", cor);
    ctx.fillStyle = cor;
    ctx.fillRect(left, top, width, height);
}


function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
