// Definição dos tipos de navios disponíveis - DEVE VIR PRIMEIRO
const tiposNavios = {
    'navio-guerra': {
        nome: 'Navio de Guerra',
        opcoes: [
            { id: 'fragata-niteroi', nome: 'Fragata Classe Niterói', imagem: 'images/ships/fragata-niteroi.png' },
            { id: 'fragata-Greenhalgh', nome: 'Fragata Classe Greenhalgh', imagem: 'images/ships/fragata-Greenhalgh.png' },
            { id: 'corveta-barroso', nome: 'Corveta Classe Barroso', imagem: 'images/ships/corveta-barroso.png' },
            { id: 'npaoc-amazonas', nome: 'NPaOc Amazonas', imagem: 'images/ships/npaoc-amazonas.png' }
        ]
    },
    'mercante': {
        nome: 'Navio Mercante',
        opcoes: [
            { id: 'mercante-container', nome: 'Navio Porta-Contêiner', imagem: 'images/ships/container.png' },
            { id: 'mercante-petroleiro', nome: 'Navio Petroleiro', imagem: 'images/ships/petroleiro.png' },
            { id: 'mercante-graneleiro', nome: 'Navio Graneleiro', imagem: 'images/ships/graneleiro.png' }
        ]
    },
    'aeronave': {
        nome: 'Aeronave',
        opcoes: [
            { id: 'p3-orion', nome: 'P-3 Orion', imagem: 'images/ships/p3-orion.png' },
            { id: 'c130', nome: 'C-130 Hércules', imagem: 'images/ships/c130.png' },
            { id: 'lynx', nome: 'Super Lynx', imagem: 'images/ships/super-lynx.png'}
        ]
    },
    'pesqueiro': {
        nome: 'Pesqueiro',
        opcoes: [
            { id: 'pesqueiro-pequeno', nome: 'Pesqueiro Pequeno', imagem: 'images/ships/pesqueiro-pequeno.png' },
            { id: 'pesqueiro-medio', nome: 'Pesqueiro Médio', imagem: 'images/ships/pesqueiro-medio.png' }
        ]
    },
    'rebocador': {
        nome: 'Rebocador',
        opcoes: [
            { id: 'rebocador-portuario', nome: 'Rebocador Portuário', imagem: 'images/ships/rebocador-portuario.png' },
            { id: 'rebocador-oceanico', nome: 'Rebocador Oceânico', imagem: 'images/ships/rebocador-oceanico.png' }
        ]
    }
}

    // Declaração no escopo global
    let map;        
    let marker; 

    
    function initMap() {
       // Valores padrão caso os campos estejam vazios
       let latitude = -23.069110; // Latitude do Arraial do Cabo/RJ
       let longitude = -41.994694; // Longitude do Arraial do Cabo/RJ     
               
       // Inicializar o mapa no contêiner 'map'
       map = new google.maps.Map(document.getElementById('map'), {
        center: { lat: latitude, lng: longitude },
        zoom: 10
       });         
            
       // Adicionar o ícone do submarino no mapa
       marker = new google.maps.Marker({
        position: { lat: latitude, lng: longitude },
        map: map,
        draggable: true,
        icon: 'images/ships/submarine-icon.png' // Substitua pelo caminho do ícone do submarino
       }); 
            
        
        // Atualizar as coordenadas no formulário quando o marcador for movido
        marker.addListener('dragend', function() {
            const position = marker.getPosition();
            const latDMS = decimalToDMS(position.lat());
            const lonDMS = decimalToDMS(position.lng());
        
            document.getElementById('lat-degrees').value = latDMS[0];
            document.getElementById('lat-minutes').value = latDMS[1];
            document.getElementById('lat-seconds').value = latDMS[2];
            document.getElementById('lat-direction').value = position.lat() < 0 ? 'S' : 'N';
        
            document.getElementById('lon-degrees').value = lonDMS[0];
            document.getElementById('lon-minutes').value = lonDMS[1];
            document.getElementById('lon-seconds').value = lonDMS[2];
            document.getElementById('lon-direction').value = position.lng() < 0 ? 'W' : 'E';
        });
    
        
        // Função auxiliar para converter DMS para decimal
        function dmsToDecimal(degrees, minutes, seconds, direction) {
            let decimal = Math.abs(degrees) + (minutes / 60) + (seconds / 3600);
            if (direction === 'S' || direction === 'W') {
                decimal = -decimal;
            }
            return decimal;
        }
        
        // Função auxiliar para converter decimal para DMS
        function decimalToDMS(decimal) {
            const degrees = Math.floor(Math.abs(decimal));
            const minutesNotTruncated = (Math.abs(decimal) - degrees) * 60;
            const minutes = Math.floor(minutesNotTruncated);
            const seconds = Math.floor((minutesNotTruncated - minutes) * 60);
            return [degrees, minutes, seconds];
        }
        
        document.getElementById('update-map').addEventListener('click', function() {
            const latDegrees = parseFloat(document.getElementById('lat-degrees').value) || 0;
            const latMinutes = parseFloat(document.getElementById('lat-minutes').value) || 0;
            const latSeconds = parseFloat(document.getElementById('lat-seconds').value) || 0;
            const latDirection = document.getElementById('lat-direction').value;
        
            const lonDegrees = parseFloat(document.getElementById('lon-degrees').value) || 0;
            const lonMinutes = parseFloat(document.getElementById('lon-minutes').value) || 0;
            const lonSeconds = parseFloat(document.getElementById('lon-seconds').value) || 0;
            const lonDirection = document.getElementById('lon-direction').value;
        
            const latitude = dmsToDecimal(latDegrees, latMinutes, latSeconds, latDirection);
            const longitude = dmsToDecimal(lonDegrees, lonMinutes, lonSeconds, lonDirection);
        
            const rumo = parseFloat(document.getElementById('rumo').value) || 0;
            const velocidade = parseFloat(document.getElementById('velocidade').value) || 0;
            const cota = parseFloat(document.getElementById('cota').value) || 0;
        
            map.setCenter({ lat: latitude, lng: longitude });
        
            // Atualizar a posição do marcador
            marker.setPosition({ lat: latitude, lng: longitude });
            marker.setTitle(`Submarino\nRumo: ${rumo}°\nVelocidade: ${velocidade} nós\nCota de Imersão: ${cota}m`);
        });
        // Torna a função initMap acessível globalmente 
        window.initMap = initMap;
 
        // Função para desenhar linha entre navios
        function drawLineBetweenShips(map, ship1, ship2) {
            const coordinates = [
                [ship1.latitude, ship1.longitude],
                [ship2.latitude, ship2.longitude]
            ];

            const distance = calculateDistance(
                ship1.latitude, ship1.longitude,
                ship2.latitude, ship2.longitude
            );

            // Desenhar linha
            const line = new google.maps.Polyline({
                path: coordinates,
                geodesic: true,
                strokeColor: 'red',
                strokeOpacity: 0.7,
                strokeWeight: 2
            });
            
            line.setMap(map);


            // Adicionar label com a distância no meio da linha
            const midpoint = {
                lat: (ship1.latitude + ship2.latitude) / 2,
                lng: (ship1.longitude + ship2.longitude) / 2
            };

            const distanceLabel = new google.maps.Marker({
                position: midpoint,
                icon: {
                    path: google.maps.SymbolPath.CIRCLE,
                    scale: 0
                },
                label: {
                    text: `${distance} km`,
                    color: 'black',
                    fontSize: '14px'
                },
                map: map
            });
        
            return line;
        }



    // Adicionar eventos para atualizar o mapa em tempo real
    latitudeInput.addEventListener('change', atualizarMapa);
    longitudeInput.addEventListener('change', atualizarMapa);
    




// Modifique a função criarNovoNavioAlvo
function criarNovoNavioAlvo() {
    console.log("Criando novo alvo");
    const container = document.getElementById('naviosDisponiveis');
    if (!container) {
        console.error("Container 'naviosDisponiveis' não encontrado!");
        return;
    }

    const navioId = Date.now();
    const navioCard = document.createElement('div');
    navioCard.className = 'ship-card';
    navioCard.id = `navio-${navioId}`;
    
    navioCard.innerHTML = `
        <div class="ship-header">
            <h4>Alvo #${container.children.length + 1}</h4>
            <button type="button" class="btn-remover" onclick="removerNavioAlvo('${navioId}')">×</button>
        </div>
        <div class="ship-content">
            <div class="form-row">
                <div class="form-group">
                    <label>Tipo de Alvo:</label>
                    <select class="tipo-alvo" onchange="atualizarOpcoesNavio('${navioId}')">
                        <option value="">Selecione o tipo</option>
                        ${Object.entries(tiposNavios).map(([key, tipo]) => 
                            `<option value="${key}">${tipo.nome}</option>`
                        ).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Selecione o Alvo:</label>
                    <select class="opcao-navio" onchange="atualizarPreviewImagem('${navioId}')" disabled>
                        <option value="">Primeiro selecione o tipo</option>
                    </select>
                </div>
            </div>

            <div class="preview-imagem">
                <img src="images/ships/default-ship.png" alt="Preview do alvo">
            </div>
    
             <!-- Container para os campos específicos -->
            <div class="campos-especificos">
                <!-- Será preenchido dinamicamente baseado no tipo selecionado -->
            </div>
        </div>
    `;
    
    container.appendChild(navioCard);
}


// Função para atualizar campos específicos baseado no tipo
function atualizarCamposEspecificos(navioId, tipo) {
    const card = document.getElementById(`navio-${navioId}`);
    const container = card.querySelector('.campos-especificos');
    
    if (tipo === 'aeronave') {
        container.innerHTML = `
            <div class="form-row">
                <div class="form-group">
                    <label>Marcação (graus):</label>
                    <input type="number" class="marcacao" min="0" max="359" placeholder="000 - 359">
                </div>
                <div class="form-group">
                    <label>Distância (jardas):</label>
                    <input type="number" class="distancia" min="0" placeholder="Distância">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Velocidade (nós):</label>
                    <input type="number" class="velocidade" min="0" placeholder="Velocidade">
                </div>
                <div class="form-group">
                    <label>Altitude (pés):</label>
                    <input type="number" class="altitude" min="0" placeholder="Altitude">
                </div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="form-row">
                <div class="form-group">
                    <label>Marcação (graus):</label>
                    <input type="number" class="marcacao" min="0" max="359" placeholder="000 - 359">
                </div>
                <div class="form-group">
                    <label>Distância (jardas):</label>
                    <input type="number" class="distancia" min="0" placeholder="Distância">
                </div>
                <div class="form-group">
                    <label>Velocidade (nós):</label>
                    <input type="number" class="velocidade" min="0" placeholder="Velocidade">
                </div>
            </div>
        `;
    }
}
// Modifique a função atualizarOpcoesNavio para incluir a atualização dos campos específicos
function atualizarOpcoesNavio(navioId) {
    const card = document.getElementById(`navio-${navioId}`);
    const tipoSelect = card.querySelector('.tipo-alvo');
    const opcaoSelect = card.querySelector('.opcao-navio');
    const previewImg = card.querySelector('.preview-imagem img');
    
    const tipoSelecionado = tipoSelect.value;
    
    if (tipoSelecionado && tiposNavios[tipoSelecionado]) {
        opcaoSelect.disabled = false;
        opcaoSelect.innerHTML = `
            <option value="">Selecione o alvo</option>
            ${tiposNavios[tipoSelecionado].opcoes.map(opcao => 
                `<option value="${opcao.id}" data-imagem="${opcao.imagem}">${opcao.nome}</option>`
            ).join('')}
        `;
        
        // Atualiza os campos específicos baseado no tipo
        atualizarCamposEspecificos(navioId, tipoSelecionado);
    } else {
        opcaoSelect.disabled = true;
        opcaoSelect.innerHTML = '<option value="">Primeiro selecione o tipo</option>';
        previewImg.src = 'images/ships/default-ship.png';
        card.querySelector('.campos-especificos').innerHTML = '';
    }
}

// Atualize a função coletarDadosNavios
function coletarDadosNavios() {
    const alvos = [];
    document.querySelectorAll('.ship-card').forEach(card => {
        const tipo = card.querySelector('.tipo-alvo').value;
        const opcao = card.querySelector('.opcao-navio').value;
        
        if (tipo && opcao) {
            const tipoNome = tiposNavios[tipo].nome;
            const opcaoNome = tiposNavios[tipo].opcoes.find(op => op.id === opcao)?.nome;
            
            const dadosComuns = {
                tipo: tipoNome,
                nome: opcaoNome,
                marcacao: card.querySelector('.marcacao').value,
                distancia: card.querySelector('.distancia').value,
                velocidade: card.querySelector('.velocidade').value
            };

            if (tipo === 'aeronave') {
                dadosComuns.altitude = card.querySelector('.altitude').value;
            }
            
            alvos.push(dadosComuns);
        }
    });
    return alvos;
}
// Função para remover um navio-alvo
function removerNavioAlvo(navioId) {
    const card = document.getElementById(`navio-${navioId}`);
    card.remove();
}

// Função para atualizar a preview da imagem quando um navio é selecionado
function atualizarPreviewImagem(navioId) {
    const card = document.getElementById(`navio-${navioId}`);
    const opcaoSelect = card.querySelector('.opcao-navio');
    const previewImg = card.querySelector('.preview-imagem img');
    
    const opcaoSelecionada = opcaoSelect.selectedOptions[0];
    if (opcaoSelecionada && opcaoSelecionada.dataset.imagem) {
        previewImg.src = opcaoSelecionada.dataset.imagem;
    } else {
        previewImg.src = 'images/ships/default-ship.png';
    }
}
// Função para gerar PDF usando jsPDF
function baixarFormulario() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const form = document.getElementById('agendamentoForm');
    const formData = new FormData(form);
    let y = 10;

    doc.setFontSize(12);
    formData.forEach((value, key) => {
        doc.text(`${key}: ${value}`, 10, y);
        y += 10;
    });

    doc.save('Agendamento_Simulador_MB.pdf');

  
    const alvosSelecionados = coletarDadosNavios();
    doc.text('Alvos Selecionados:', 20, y); y += 10;
    
    alvosSelecionados.forEach(alvo => {
        doc.text(`- ${alvo.nome} (${alvo.tipo})`, 30, y); y += 7;
        doc.text(`  Marcação: ${alvo.marcacao}°, Distância: ${alvo.distancia} jardas, Velocidade: ${alvo.velocidade} nós`, 35, y);
        if (alvo.altitude) {
            y += 7;
            doc.text(`  Altitude: ${alvo.altitude} pés`, 35, y);
        }
        y += 10;
    });






}};