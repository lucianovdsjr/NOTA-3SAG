function resolver(){

    const demandaDesktop =
        Number(document.getElementById("desktop").value);

    const demandaNotebook =
        Number(document.getElementById("notebook").value);

    const demandaNetbook =
        Number(document.getElementById("netbook").value);

    let melhorX = 0;
    let melhorY = 0;
    let menorCusto = Infinity;

    for(let x=0;x<=20;x+=0.1){

        for(let y=0;y<=20;y+=0.1){

            if(
                8000*x + 2000*y >= demandaDesktop &&
                1000*x + 1000*y >= demandaNotebook &&
                2000*x + 7000*y >= demandaNetbook
            ){

                let custo =
                    150000*x +
                    210000*y;

                if(custo < menorCusto){

                    menorCusto = custo;
                    melhorX = x;
                    melhorY = y;
                }
            }
        }
    }

    const prodDesktop =
        8000*melhorX + 2000*melhorY;

    const prodNotebook =
        1000*melhorX + 1000*melhorY;

    const prodNetbook =
        2000*melhorX + 7000*melhorY;

    document.getElementById("resultado")
    .innerHTML = `

    <h3>Solução Encontrada</h3>

    <div class="resultado-grid">

        <div class="info">
            <strong>Manaus</strong><br>
            ${melhorX.toFixed(1)} dias
        </div>

        <div class="info">
            <strong>Região Sul</strong><br>
            ${melhorY.toFixed(1)} dias
        </div>

        <div class="info">
            <strong>Custo Total</strong><br>
            R$ ${menorCusto.toLocaleString('pt-BR',{
                minimumFractionDigits:2
            })}
        </div>

        <div class="info">
            <strong>Desktops Produzidos</strong><br>
            ${Math.round(prodDesktop)}
        </div>

        <div class="info">
            <strong>Notebooks Produzidos</strong><br>
            ${Math.round(prodNotebook)}
        </div>

        <div class="info">
            <strong>Netbooks Produzidos</strong><br>
            ${Math.round(prodNetbook)}
        </div>

    </div>
    `;
}