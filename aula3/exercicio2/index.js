// A 'main()' só deve ser executada quando tudo estiver carregado
window.onload = main;

function main() {
    const centroX = 300;
    const centroY = 250;
    const raio = 100;
    const cor = "blue";

    const canvas = document.getElementById('meucanvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        console.error("Não consegui abrir o contexto 2d para o Canvas 1.");
        return;
    }

    desenharCirculoSegmentos(ctx, centroX, centroY, raio, cor, 16);
}

function desenharCirculoSegmentos(ctx, centroX, centroY, raio, cor,numSegmentos) {
    ctx.beginPath();
    const anguloIncremento = (2 * Math.PI) / numSegmentos;

    let angulo = 0;
    let x = centroX + raio * Math.cos(angulo);
    let y = centroY + raio * Math.sin(angulo);
    ctx.moveTo(x, y);

    for (let i = 0; i < numSegmentos; i++) {
        angulo += anguloIncremento;
        x = centroX + raio * Math.cos(angulo);
        y = centroY + raio * Math.sin(angulo);
        ctx.lineTo(x, y);
    }

    ctx.closePath();
    ctx.fillStyle = cor;
    ctx.fill();
    ctx.strokeStyle = "darkblue";
    ctx.lineWidth = 2;
    ctx.stroke();
}
