// Banco de dados de aeroportos (exemplo inicial, pode expandir para todos)
let airportDB = {
    "SBGR": { lat: -23.4356, lon: -46.4731, nome: "São Paulo/Guarulhos Intl" },
    "SBRJ": { lat: -22.9105, lon: -43.1631, nome: "Rio de Janeiro/Santos Dumont" },
    "SBSP": { lat: -23.6261, lon: -46.6566, nome: "São Paulo/Congonhas" },
    "SBGL": { lat: -22.8099, lon: -43.2506, nome: "Rio de Janeiro/Galeão" },
    "SBCT": { lat: -25.5285, lon: -49.1758, nome: "Curitiba/Afonso Pena" },
    "SBPA": { lat: -29.9944, lon: -51.1714, nome: "Porto Alegre/Salgado Filho" },
    "SBFL": { lat: -27.6703, lon: -48.5525, nome: "Florianópolis/Hercílio Luz" }
};

function buscarCoordenadas(codigo) {
    codigo = codigo.trim().toUpperCase();

    if (codigo.includes(',')) {
        const [lat, lon] = codigo.split(',').map(Number);
        if (!isNaN(lat) && !isNaN(lon)) {
            return { lat, lon, nome: "Coordenadas informadas" };
        }
    }

    if (airportDB[codigo]) {
        return airportDB[codigo];
    }

    throw new Error("Aeroporto/Coordenadas não encontrado: " + codigo);
}

function calcularDistancia(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) ** 2 +
              Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) *
              Math.sin(dLon/2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function gerarPlano() {
    try {
        const origem = buscarCoordenadas(document.getElementById('origem').value);
        const destino = buscarCoordenadas(document.getElementById('destino').value);
        const consumo = parseFloat(document.getElementById('consumo').value);
        const velocidade = parseFloat(document.getElementById('velocidade').value);

        const distancia = calcularDistancia(origem.lat, origem.lon, destino.lat, destino.lon);
        const tempoHoras = distancia / velocidade;
        const combustivel = tempoHoras * consumo;

        const altitudes = Math.round(distancia / 50) * 1000;

        document.getElementById('resultado').innerHTML = `
            <h2>Plano de Voo</h2>
            <p><strong>Origem:</strong> ${origem.nome} (${origem.lat.toFixed(4)}, ${origem.lon.toFixed(4)})</p>
            <p><strong>Destino:</strong> ${destino.nome} (${destino.lat.toFixed(4)}, ${destino.lon.toFixed(4)})</p>
            <p><strong>Distância:</strong> ${distancia.toFixed(2)} km</p>
            <p><strong>Tempo estimado:</strong> ${tempoHoras.toFixed(2)} h</p>
            <p><strong>Altitude sugerida:</strong> FL${Math.round(altitudes/100)}</p>
            <p><strong>Combustível estimado:</strong> ${combustivel.toFixed(1)} litros</p>
        `;
    } catch (err) {
        alert(err.message);
    }
}
