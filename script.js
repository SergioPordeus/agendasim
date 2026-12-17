// Definição dos tipos de navios disponíveis - DEVE VIR PRIMEIRO
const tiposNavios = {
    'navio-guerra': {
        nome: 'Navio de Guerra',
        opcoes: [
            { id: 'fragata-niteroi', nome: 'Fragata Classe Niterói', imagem: 'images/ships/fragata-niteroi.png' },
            { id: 'fragata-Greenhalgh', nome: 'Fragata Classe Greenhalgh', imagem: 'images/ships/fragata-greenhalgh.png' },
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
            { id: 'lynx', nome: 'Super Lynx', imagem: 'images/ships/super-lynx.png' }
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
};

// Cores para cada tipo de alvo no mapa
const coresAlvos = {
    'navio-guerra': '#FF0000',      // Vermelho - Ameaça militar
    'mercante': '#00AA00',          // Verde - Civil
    'aeronave': '#FF6600',          // Laranja - Ameaça aérea
    'pesqueiro': '#0088FF',         // Azul - Civil pequeno
    'rebocador': '#888888'          // Cinza - Serviço
};

// Função para criar ícone colorido de alvo
function createTargetIcon(tipo, tamanho = 35, rumo = 0) {
    const cor = coresAlvos[tipo] || '#0a3161';

    let svgContent = '';

    // Definir SVG específico para cada tipo
    switch (tipo) {
        case 'navio-guerra':
            // Navio de guerra - forma de destroyer
            svgContent = `
                <path d="M17.5 8 L22 15 L22 22 L13 22 L13 15 Z" fill="${cor}" stroke="#000" stroke-width="1"/>
                <rect x="15" y="12" width="5" height="3" fill="#000" opacity="0.3"/>
                <polygon points="17.5,8 15,12 20,12" fill="${cor}"/>
            `;
            break;

        case 'mercante':
            // Navio mercante - forma de container
            svgContent = `
                <rect x="12" y="12" width="11" height="10" fill="${cor}" stroke="#000" stroke-width="1"/>
                <rect x="14" y="14" width="2" height="2" fill="#FFF" opacity="0.6"/>
                <rect x="17" y="14" width="2" height="2" fill="#FFF" opacity="0.6"/>
                <rect x="20" y="14" width="2" height="2" fill="#FFF" opacity="0.6"/>
                <polygon points="17.5,10 12,12 23,12" fill="${cor}" stroke="#000" stroke-width="1"/>
            `;
            break;

        case 'aeronave':
            // Aeronave - forma de avião
            svgContent = `
                <ellipse cx="17.5" cy="17" rx="3" ry="8" fill="${cor}" stroke="#000" stroke-width="1"/>
                <path d="M10 17 L14.5 17 L14.5 19 L10 20 Z" fill="${cor}" stroke="#000" stroke-width="0.5"/>
                <path d="M25 17 L20.5 17 L20.5 19 L25 20 Z" fill="${cor}" stroke="#000" stroke-width="0.5"/>
                <path d="M15 23 L17.5 25 L20 23 Z" fill="${cor}" stroke="#000" stroke-width="0.5"/>
            `;
            break;

        case 'pesqueiro':
            // Pesqueiro - barco pequeno
            svgContent = `
                <path d="M13 18 L22 18 L21 22 L14 22 Z" fill="${cor}" stroke="#000" stroke-width="1"/>
                <line x1="17.5" y1="12" x2="17.5" y2="18" stroke="#000" stroke-width="1"/>
                <polygon points="17.5,12 17.5,15 15,15" fill="${cor}" opacity="0.7"/>
            `;
            break;

        case 'rebocador':
            // Rebocador - forma compacta e robusta
            svgContent = `
                <rect x="13" y="15" width="9" height="7" fill="${cor}" stroke="#000" stroke-width="1"/>
                <rect x="15" y="12" width="5" height="3" fill="${cor}" stroke="#000" stroke-width="1"/>
                <circle cx="17.5" cy="19" r="1.5" fill="#FFF" opacity="0.7"/>
            `;
            break;

        default:
            // Ícone padrão - círculo
            svgContent = `
                <circle cx="17.5" cy="17.5" r="8" fill="${cor}" stroke="#000" stroke-width="1.5"/>
                <circle cx="17.5" cy="17.5" r="3" fill="#000" opacity="0.3"/>
            `;
    }

    return L.divIcon({
        className: 'target-icon-custom',
        html: `
            <div style="position: relative; width: ${tamanho}px; height: ${tamanho}px; transform: rotate(${rumo}deg);">
                <svg width="${tamanho}" height="${tamanho}" viewBox="0 0 35 35">
                    <defs>
                        <filter id="shadow-${tipo}">
                            <feDropShadow dx="0" dy="2" stdDeviation="1.5" flood-opacity="0.5"/>
                        </filter>
                    </defs>
                    <g filter="url(#shadow-${tipo})">
                        ${svgContent}
                        <!-- Seta indicadora de rumo (aponta para cima quando rumo = 0°) -->
                        <path d="M17.5 3 L15 7 L20 7 Z" fill="#FFD700" stroke="#000" stroke-width="0.8"/>
                    </g>
                </svg>
            </div>
        `,
        iconSize: [tamanho, tamanho],
        iconAnchor: [tamanho / 2, tamanho / 2]
    });
}

// Horários disponíveis para agendamento
const horariosDisponiveis = [
    { valor: '08:00-10:00', texto: '08:00 - 10:00' },
    { valor: '10:00-12:00', texto: '10:00 - 12:00' },
    { valor: '13:00-15:00', texto: '13:00 - 15:00' },
    { valor: '15:00-17:00', texto: '15:00 - 17:00' }
];

// Função para atualizar horários disponíveis quando uma data é selecionada
function atualizarHorariosDisponiveis() {
    const dataInput = document.getElementById('data');
    const horarioSelect = document.getElementById('horario');

    if (!dataInput || !horarioSelect) return;

    const dataSelecionada = dataInput.value;

    if (!dataSelecionada) {
        horarioSelect.innerHTML = '<option value="">Primeiro selecione uma data</option>';
        horarioSelect.disabled = true;
        return;
    }

    // Limpar opções anteriores
    horarioSelect.innerHTML = '<option value="">Selecione um horário</option>';

    // Adicionar horários disponíveis
    horariosDisponiveis.forEach(horario => {
        const option = document.createElement('option');
        option.value = horario.valor;
        option.textContent = horario.texto;
        horarioSelect.appendChild(option);
    });

    horarioSelect.disabled = false;
}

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
            
            <!-- Botão para adicionar ao mapa -->
            <div style="text-align: center; margin-top: 15px;">
                <button type="button" class="button" onclick="adicionarAlvoAoMapa('${navioId}')" style="background: #28a745;">
                    📍 Adicionar ao Mapa
                </button>
            </div>
        </div>
    `;

    container.appendChild(navioCard);
}

// Função para adicionar alvo ao mapa
function adicionarAlvoAoMapa(navioId) {
    const card = document.getElementById(`navio-${navioId}`);
    if (!card) {
        alert('Alvo não encontrado!');
        return;
    }

    const tipoAlvo = card.querySelector('.tipo-alvo').value;
    const opcaoNavio = card.querySelector('.opcao-navio').value;
    const marcacao = card.querySelector('.marcacao')?.value;
    const distancia = card.querySelector('.distancia')?.value;

    if (!tipoAlvo || !opcaoNavio) {
        alert('Por favor, selecione o tipo e o alvo antes de adicionar ao mapa!');
        return;
    }

    if (!marcacao || !distancia) {
        alert('Por favor, preencha a marcação e distância do alvo!');
        return;
    }

    // Obter nome do alvo
    const opcaoInfo = tiposNavios[tipoAlvo].opcoes.find(op => op.id === opcaoNavio);
    const nomeAlvo = opcaoInfo ? opcaoInfo.nome : 'Alvo';

    // Obter posição do submarino
    const subLat = parseFloat(document.getElementById('sub-latitude')?.value) || -23.0000;
    const subLong = parseFloat(document.getElementById('sub-longitude')?.value) || -43.0000;

    // Converter marcação e distância para coordenadas
    const marcacaoRad = (parseFloat(marcacao) * Math.PI) / 180;
    const distanciaKm = parseFloat(distancia) * 0.0009144; // jardas para km

    // Calcular nova posição (aproximação simples)
    const R = 6371; // Raio da Terra em km
    const lat1 = (subLat * Math.PI) / 180;
    const lon1 = (subLong * Math.PI) / 180;

    const lat2 = Math.asin(
        Math.sin(lat1) * Math.cos(distanciaKm / R) +
        Math.cos(lat1) * Math.sin(distanciaKm / R) * Math.cos(marcacaoRad)
    );

    const lon2 = lon1 + Math.atan2(
        Math.sin(marcacaoRad) * Math.sin(distanciaKm / R) * Math.cos(lat1),
        Math.cos(distanciaKm / R) - Math.sin(lat1) * Math.sin(lat2)
    );

    const novaLat = (lat2 * 180) / Math.PI;
    const novaLong = (lon2 * 180) / Math.PI;

    // Criar dados do navio com informações completas
    const velocidade = card.querySelector('.velocidade')?.value || '0';
    const altitude = card.querySelector('.altitude')?.value;
    const rumoAlvo = card.querySelector('.rumo-alvo')?.value || '0';

    const shipData = {
        id: navioId,
        nome: nomeAlvo,
        tipo: tiposNavios[tipoAlvo].nome,
        tipoAlvo: tipoAlvo,
        latitude: novaLat,
        longitude: novaLong,
        marcacao: marcacao,
        distancia: distancia,
        velocidade: velocidade,
        altitude: altitude,
        rumo: rumoAlvo
    };

    // Adicionar ao mapa
    if (window.shipManager) {
        window.shipManager.addShip(shipData);
        alert(`${nomeAlvo} adicionado ao mapa!\nPosição: ${novaLat.toFixed(6)}, ${novaLong.toFixed(6)}`);

        // Mudar cor do botão para indicar que foi adicionado
        const botao = card.querySelector('button[onclick*="adicionarAlvoAoMapa"]');
        if (botao) {
            botao.textContent = '✅ Adicionado ao Mapa';
            botao.style.background = '#6c757d';
            botao.disabled = true;
        }
    } else {
        alert('Sistema de mapa não está disponível. Aguarde a inicialização.');
    }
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
            <div class="form-row">
                <div class="form-group">
                    <label>Rumo do Alvo (graus):</label>
                    <input type="number" class="rumo-alvo" min="0" max="359" placeholder="000 - 359">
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
            <div class="form-row">
                <div class="form-group">
                    <label>Rumo do Alvo (graus):</label>
                    <input type="number" class="rumo-alvo" min="0" max="359" placeholder="000 - 359">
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
                velocidade: card.querySelector('.velocidade').value,
                rumo: card.querySelector('.rumo-alvo')?.value || '0'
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
// Desenha o gráfico tático do cenário no PDF: submarino centralizado,
// alvos posicionados pela marcação e distância, anéis de distância e rosa dos ventos.
function desenharGraficoTatico(doc, alvos, rumoSubmarino, yTopo) {
    const cx = 105;              // centro horizontal da página A4 (mm)
    const raio = 72;             // raio do gráfico (mm)
    const cy = yTopo + raio + 8; // centro vertical do gráfico
    const azulMarinha = [5, 15, 65];
    const amareloOuro = [250, 185, 50];
    const verdeBrasil = [7, 149, 81];

    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('Gráfico Tático do Cenário', 20, yTopo);

    // Fundo do gráfico
    doc.setFillColor(232, 236, 245);
    doc.setDrawColor(...azulMarinha);
    doc.setLineWidth(0.6);
    doc.circle(cx, cy, raio, 'FD');

    // Escala: maior distância entre os alvos ocupa 88% do raio
    const distMax = Math.max(...alvos.map(a => parseFloat(a.distancia) || 0), 1000);
    const escala = (raio * 0.88) / distMax;

    // Anéis de distância (4 anéis) com rótulo em jardas
    doc.setLineWidth(0.2);
    doc.setDrawColor(120, 130, 160);
    doc.setFontSize(7);
    doc.setTextColor(80, 90, 120);
    for (let i = 1; i <= 4; i++) {
        const r = raio * i / 4;
        doc.circle(cx, cy, r, 'S');
        const jardas = Math.round((r / escala) / 500) * 500;
        doc.text(`${jardas} jd`, cx + 2, cy - r + 3);
    }

    // Linhas de marcação a cada 30 graus
    for (let g = 0; g < 360; g += 30) {
        const rad = g * Math.PI / 180;
        doc.line(cx, cy, cx + raio * Math.sin(rad), cy - raio * Math.cos(rad));
    }

    // Rosa dos ventos
    doc.setFontSize(10);
    doc.setTextColor(...azulMarinha);
    doc.text('N', cx, cy - raio - 3, { align: 'center' });
    doc.text('S', cx, cy + raio + 6, { align: 'center' });
    doc.text('L', cx + raio + 4, cy + 1.5, { align: 'center' });
    doc.text('O', cx - raio - 4, cy + 1.5, { align: 'center' });

    // Alvos: linha tracejada do submarino, marcador numerado e rótulo
    alvos.forEach((alvo, index) => {
        const marc = parseFloat(alvo.marcacao) || 0;
        const dist = parseFloat(alvo.distancia) || 0;
        const rad = marc * Math.PI / 180;
        const x = cx + dist * escala * Math.sin(rad);
        const y = cy - dist * escala * Math.cos(rad);

        doc.setDrawColor(150, 160, 190);
        doc.setLineWidth(0.25);
        doc.setLineDashPattern([1.5, 1.5], 0);
        doc.line(cx, cy, x, y);
        doc.setLineDashPattern([], 0);

        doc.setFillColor(...amareloOuro);
        doc.setDrawColor(...azulMarinha);
        doc.setLineWidth(0.4);
        doc.circle(x, y, 4.2, 'FD');
        doc.setFontSize(9);
        doc.setTextColor(...azulMarinha);
        doc.text(String(index + 1), x, y + 1.2, { align: 'center' });

        // Seta de rumo de navegação do alvo, saindo do marcador
        const rumoAlvo = parseFloat(alvo.rumo) || 0;
        const ra = rumoAlvo * Math.PI / 180;
        const sx = Math.sin(ra), sy = -Math.cos(ra);
        const inicioX = x + 5 * sx, inicioY = y + 5 * sy;
        const pontaX = x + 13 * sx, pontaY = y + 13 * sy;
        doc.setDrawColor(...verdeBrasil);
        doc.setLineWidth(0.7);
        doc.line(inicioX, inicioY, pontaX, pontaY);
        const asa = 2.6;
        doc.setFillColor(...verdeBrasil);
        doc.triangle(
            pontaX, pontaY,
            pontaX - asa * Math.sin(ra - 0.45), pontaY + asa * Math.cos(ra - 0.45),
            pontaX - asa * Math.sin(ra + 0.45), pontaY + asa * Math.cos(ra + 0.45),
            'F'
        );

        // Rótulo afastado radialmente do centro, para não encavalar perto do submarino
        doc.setFontSize(7.5);
        doc.setTextColor(0, 0, 0);
        const rotulo = `${index + 1}. ${alvo.nome} - ${alvo.marcacao}° / ${alvo.distancia} jd / rumo ${alvo.rumo}°`;
        const lx = cx + (dist * escala + 8) * Math.sin(rad);
        const ly = cy - (dist * escala + 8) * Math.cos(rad);
        const alinhamento = Math.sin(rad) > 0.35 ? 'left' : (Math.sin(rad) < -0.35 ? 'right' : 'center');
        doc.text(rotulo, lx, ly + 1, { align: alinhamento });
    });

    // Submarino centralizado, seta orientada pelo rumo
    const rumo = parseFloat(rumoSubmarino) || 0;
    const rr = rumo * Math.PI / 180;
    const ponta = [cx + 9 * Math.sin(rr), cy - 9 * Math.cos(rr)];
    const baseEsq = [cx + 6 * Math.sin(rr + 2.5), cy - 6 * Math.cos(rr + 2.5)];
    const baseDir = [cx + 6 * Math.sin(rr - 2.5), cy - 6 * Math.cos(rr - 2.5)];
    doc.setFillColor(...verdeBrasil);
    doc.setDrawColor(...azulMarinha);
    doc.setLineWidth(0.4);
    doc.triangle(ponta[0], ponta[1], baseEsq[0], baseEsq[1], baseDir[0], baseDir[1], 'FD');
    doc.setFontSize(8);
    doc.setTextColor(...azulMarinha);
    doc.text(`Submarino - rumo ${rumo}°`, cx, cy + 13, { align: 'center' });

    doc.setTextColor(0, 0, 0);
    return cy + raio + 12;
}

// Função para gerar e baixar o PDF do formulário
function baixarFormulario() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let y = 20;

    // Título
    doc.setFontSize(16);
    doc.text('MARINHA DO BRASIL', 105, y, { align: 'center' });
    y += 10;
    doc.setFontSize(12);
    doc.text('Agendamento do Simulador de Submarinos', 105, y, { align: 'center' });
    y += 15;

    // Informações do Agendamento
    doc.setFontSize(14);
    doc.text('Informações do Agendamento', 20, y);
    y += 10;
    doc.setFontSize(10);

    const tipoTreinamento = document.getElementById('tipoTreinamento').value;
    const om = document.getElementById('om').value;
    const data = document.getElementById('data').value;
    const horario = document.getElementById('horario').value;
    const participantes = document.getElementById('participantes').value;
    const ramal = document.getElementById('ramal').value;
    const responsavel = document.getElementById('responsavel').value;

    doc.text(`Tipo de Simulador: ${tipoTreinamento}`, 20, y); y += 7;
    doc.text(`Organização Militar: ${om}`, 20, y); y += 7;
    doc.text(`Data do Treinamento: ${data}`, 20, y); y += 7;
    doc.text(`Horário: ${horario}`, 20, y); y += 7;
    doc.text(`Número de Participantes: ${participantes}`, 20, y); y += 7;
    doc.text(`Ramal para Contato: ${ramal}`, 20, y); y += 7;
    doc.text(`Responsável: ${responsavel}`, 20, y); y += 15;

    // Configuração do Cenário
    doc.setFontSize(14);
    doc.text('Configuração do Cenário', 20, y);
    y += 10;
    doc.setFontSize(10);

    const tipoCenario = document.getElementById('tipoCenario').value;
    const dificuldade = document.getElementById('dificuldade').value;
    const latitude = document.getElementById('latitude').value;
    const longitude = document.getElementById('longitude').value;
    const estadoMar = document.getElementById('estadoMar').value;
    const visibilidade = document.getElementById('visibilidade').value;
    const periodo = document.getElementById('periodo').value;
    const correntes = document.getElementById('correntes').value;

    doc.text(`Tipo de Cenário: ${tipoCenario}`, 20, y); y += 7;
    doc.text(`Nível de Dificuldade: ${dificuldade}`, 20, y); y += 7;
    doc.text(`Latitude: ${latitude}`, 20, y); y += 7;
    doc.text(`Longitude: ${longitude}`, 20, y); y += 7;
    doc.text(`Estado do Mar: ${estadoMar}`, 20, y); y += 7;
    doc.text(`Visibilidade: ${visibilidade}`, 20, y); y += 7;
    doc.text(`Período do Dia: ${periodo}`, 20, y); y += 7;
    doc.text(`Correntes Marinhas: ${correntes}`, 20, y); y += 15;

    // Alvos Selecionados
    doc.setFontSize(14);
    doc.text('Alvos Selecionados', 20, y);
    y += 10;
    doc.setFontSize(10);

    const alvosSelecionados = coletarDadosNavios();

    if (alvosSelecionados.length > 0) {
        alvosSelecionados.forEach((alvo, index) => {
            doc.text(`${index + 1}. ${alvo.nome} (${alvo.tipo})`, 20, y); y += 7;
            doc.text(`   Marcação: ${alvo.marcacao}°, Distância: ${alvo.distancia} jardas, Velocidade: ${alvo.velocidade} nós, Rumo: ${alvo.rumo}°`, 25, y);
            if (alvo.altitude) {
                y += 7;
                doc.text(`   Altitude: ${alvo.altitude} pés`, 25, y);
            }
            y += 10;

            // Adicionar nova página se necessário
            if (y > 270) {
                doc.addPage();
                y = 20;
            }
        });
    } else {
        doc.text('Nenhum alvo selecionado', 20, y); y += 10;
    }

    // Observações
    const observacoes = document.getElementById('observacoesCenario').value;
    if (observacoes) {
        if (y > 240) {
            doc.addPage();
            y = 20;
        }
        doc.setFontSize(14);
        doc.text('Observações', 20, y);
        y += 10;
        doc.setFontSize(10);
        const lines = doc.splitTextToSize(observacoes, 170);
        doc.text(lines, 20, y);
    }

    // Gráfico tático do cenário (submarino centralizado, alvos de perto)
    if (alvosSelecionados.length > 0) {
        doc.addPage();
        const rumoSubmarino = document.getElementById('sub-rumo')?.value || 0;
        desenharGraficoTatico(doc, alvosSelecionados, rumoSubmarino, 20);
    }

    // Salvar PDF
    doc.save('agendamento_simulador.pdf');
}

// Função para inicializar o mapa
function initializeMap() {
    // Criar o mapa centrado em uma posição inicial
    const map = L.map('map').setView([-23.0000, -43.0000], 10); // Rio de Janeiro como exemplo

    // Adicionar camada do OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    return map;
}

// Função para calcular marcação (bearing) entre dois pontos em graus
function calcularMarcacao(lat1, lon1, lat2, lon2) {
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const y = Math.sin(dLon) * Math.cos(lat2 * Math.PI / 180);
    const x = Math.cos(lat1 * Math.PI / 180) * Math.sin(lat2 * Math.PI / 180) -
        Math.sin(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.cos(dLon);
    const marcacao = Math.atan2(y, x) * 180 / Math.PI;
    return Math.round((marcacao + 360) % 360); // Normalizar para 0-359
}

// Função para calcular distância entre dois pontos em jardas
function calcularDistanciaJardas(lat1, lon1, lat2, lon2) {
    const R = 6371; // Raio da Terra em km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distKm = R * c;

    return Math.round(distKm * 1093.61); // Converter para jardas
}

// Função para criar ícone de submarino rotacionável
function createSubmarineIcon(rumo) {
    return L.divIcon({
        className: 'submarine-icon',
        html: `
            <div style="transform: rotate(${rumo}deg); width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">
                <svg width="40" height="40" viewBox="0 0 40 40">
                    <defs>
                        <filter id="shadow">
                            <feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.3"/>
                        </filter>
                    </defs>
                    <!-- Seta do submarino -->
                    <path d="M 20 5 L 30 20 L 25 20 L 25 35 L 15 35 L 15 20 L 10 20 Z" 
                          fill="#FF4444" 
                          stroke="#8B0000" 
                          stroke-width="1.5" 
                          filter="url(#shadow)"/>
                    <!-- Círculo central -->
                    <circle cx="20" cy="20" r="4" fill="#8B0000" stroke="#FFFFFF" stroke-width="1"/>
                </svg>
            </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });
}

// Função para adicionar submarino ao mapa
function addSubmarineToMap(map, position) {
    const { latitude, longitude, rumo, profundidade } = position;

    const submarineIcon = createSubmarineIcon(rumo || 0);

    const marker = L.marker([latitude, longitude], {
        icon: submarineIcon,
        draggable: true,
        title: 'Submarino (arraste para mover)'
    }).addTo(map);

    // Popup com informações
    marker.bindPopup(`
        <strong>🎯 SUBMARINO</strong><br>
        Rumo: ${rumo}°<br>
        Profundidade: ${profundidade || 20}m<br>
        Lat: ${latitude.toFixed(6)}<br>
        Long: ${longitude.toFixed(6)}<br>
        <em>Arraste para mover</em>
    `);

    // Atualizar campos quando arrastar
    marker.on('dragend', function (event) {
        const position = event.target.getLatLng();
        document.getElementById('sub-latitude').value = position.lat.toFixed(6);
        document.getElementById('sub-longitude').value = position.lng.toFixed(6);

        // Atualizar popup
        marker.setPopupContent(`
            <strong>🎯 SUBMARINO</strong><br>
            Rumo: ${rumo}°<br>
            Profundidade: ${profundidade || 20}m<br>
            Lat: ${position.lat.toFixed(6)}<br>
            Long: ${position.lng.toFixed(6)}<br>
            <em>Arraste para mover</em>
        `);
    });

    // Atualizar rotação quando rumo mudar
    const rumoInput = document.getElementById('sub-rumo');
    if (rumoInput) {
        rumoInput.addEventListener('change', function () {
            const novoRumo = parseFloat(this.value) || 0;
            const novoIcone = createSubmarineIcon(novoRumo);
            marker.setIcon(novoIcone);
            marker.setPopupContent(`
                <strong>🎯 SUBMARINO</strong><br>
                Rumo: ${novoRumo}°<br>
                Profundidade: ${profundidade || 20}m<br>
                Lat: ${latitude.toFixed(6)}<br>
                Long: ${longitude.toFixed(6)}<br>
                <em>Arraste para mover</em>
            `);
        });
    }

    return marker;
}

// Função para adicionar navio ao mapa (MODIFICADA - agora com arraste e cores)
function addShipToMap(map, ship) {
    const { latitude, longitude, nome, tipo, id, tipoAlvo } = ship;

    // Criar ícone personalizado baseado no tipo
    let shipIcon;
    if (tipoAlvo && coresAlvos[tipoAlvo]) {
        // Usar ícone colorido para alvos com rumo
        const rumoAlvo = parseInt(ship.rumo) || 0;
        shipIcon = createTargetIcon(tipoAlvo, 35, rumoAlvo);
    } else {
        // Usar ícone padrão de navio
        shipIcon = L.divIcon({
            className: 'ship-icon',
            html: `<i class="fas fa-ship"></i>`,
            iconSize: [30, 30]
        });
    }

    // Adicionar marcador do navio com capacidade de arrastar
    const marker = L.marker([latitude, longitude], {
        icon: shipIcon,
        draggable: true,  // Habilitado arraste
        title: nome + ' (arraste para mover)'
    }).addTo(map);

    // Definir nome legível do tipo
    const tipoNome = tipoAlvo ? (tiposNavios[tipoAlvo]?.nome || tipo) : tipo;

    // Criar conteúdo do tooltip baseado nos dados disponíveis
    let tooltipContent = `<div style="font-family: Arial; font-size: 12px;">
        <strong style="font-size: 14px; color: ${coresAlvos[tipoAlvo] || '#0a3161'};">${nome}</strong><br>
        <strong>Tipo:</strong> ${tipoNome}<br>`;

    if (ship.marcacao) {
        tooltipContent += `<strong>Marcação:</strong> ${ship.marcacao}°<br>`;
    }
    if (ship.distancia) {
        tooltipContent += `<strong>Distância:</strong> ${ship.distancia} jardas<br>`;
    }
    if (ship.velocidade) {
        tooltipContent += `<strong>Velocidade:</strong> ${ship.velocidade} nós<br>`;
    }
    if (ship.rumo !== undefined && ship.rumo !== null) {
        tooltipContent += `<strong>Rumo do Alvo:</strong> ${ship.rumo}°<br>`;
    }
    if (ship.altitude) {
        tooltipContent += `<strong>Altitude:</strong> ${ship.altitude} pés<br>`;
    }

    tooltipContent += `<strong>Posição:</strong><br>
        Lat: ${latitude.toFixed(6)}<br>
        Long: ${longitude.toFixed(6)}<br>
        <em style="color: #666;">Arraste para mover</em>
    </div>`;

    // Adicionar popup com informações do navio
    marker.bindPopup(tooltipContent);

    // Adicionar tooltip que aparece ao passar o mouse (permanente)
    marker.bindTooltip(tooltipContent, {
        permanent: false,
        direction: 'top',
        offset: [0, -15],
        opacity: 0.95,
        className: 'custom-tooltip'
    });

    // Evento quando o marcador for arrastado
    marker.on('dragend', function (event) {
        const position = event.target.getLatLng();
        console.log(`${nome} movido para: Lat ${position.lat.toFixed(6)}, Lng ${position.lng.toFixed(6)}`);

        // Obter posição do submarino para recalcular marcação e distância
        let novaMarcacao = ship.marcacao;
        let novaDistancia = ship.distancia;

        if (window.shipManager && window.shipManager.submarine) {
            const subPos = window.shipManager.submarine.getLatLng();
            novaMarcacao = calcularMarcacao(subPos.lat, subPos.lng, position.lat, position.lng);
            novaDistancia = calcularDistanciaJardas(subPos.lat, subPos.lng, position.lat, position.lng);
        }

        // Atualizar dados do navio
        if (id && ship) {
            ship.latitude = position.lat;
            ship.longitude = position.lng;
            ship.marcacao = novaMarcacao;
            ship.distancia = novaDistancia;
        }

        // Criar novo conteúdo do tooltip com valores atualizados
        let novoTooltipContent = `<div style="font-family: Arial; font-size: 12px;">
            <strong style="font-size: 14px; color: ${coresAlvos[tipoAlvo] || '#0a3161'};">${nome}</strong><br>
            <strong>Tipo:</strong> ${tipoNome}<br>`;

        if (novaMarcacao !== undefined) {
            novoTooltipContent += `<strong>Marcação:</strong> ${novaMarcacao}°<br>`;
        }
        if (novaDistancia !== undefined) {
            novoTooltipContent += `<strong>Distância:</strong> ${novaDistancia} jardas<br>`;
        }
        if (ship.velocidade) {
            novoTooltipContent += `<strong>Velocidade:</strong> ${ship.velocidade} nós<br>`;
        }
        if (ship.altitude) {
            novoTooltipContent += `<strong>Altitude:</strong> ${ship.altitude} pés<br>`;
        }

        novoTooltipContent += `<strong>Posição:</strong><br>
            Lat: ${position.lat.toFixed(6)}<br>
            Long: ${position.lng.toFixed(6)}<br>
            <em style="color: #666;">Arraste para mover</em>
        </div>`;

        // Atualizar popup e tooltip
        marker.setPopupContent(novoTooltipContent);
        marker.setTooltipContent(novoTooltipContent);

        // Atualizar linhas de distância se shipManager existir
        if (window.shipManager && window.shipManager.updateDistanceLines) {
            window.shipManager.updateDistanceLines();
        }
    });

    // Armazenar referência ao tipo de alvo no marcador
    marker.tipoAlvo = tipoAlvo;
    marker.shipId = id;

    return marker;
}

// Função para calcular distância entre dois pontos
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Raio da Terra em km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    return distance.toFixed(2); // Retorna distância em km com 2 casas decimais
}

// Função auxiliar para converter graus em radianos
function toRad(degrees) {
    return degrees * Math.PI / 180;
}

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
    const line = L.polyline(coordinates, {
        color: 'red',
        weight: 2,
        opacity: 0.7
    }).addTo(map);

    // Adicionar label com a distância no meio da linha
    const midpoint = [
        (ship1.latitude + ship2.latitude) / 2,
        (ship1.longitude + ship2.longitude) / 2
    ];

    L.marker(midpoint, {
        icon: L.divIcon({
            className: 'distance-label',
            html: `${distance} km`
        })
    }).addTo(map);

    return line;
}

// Estilos do mapa
const mapStyles = `
    #map {
        height: 500px;
        width: 100%;
        margin: 20px 0;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    
    .ship-icon {
        color: #0a3161;
        font-size: 24px;
        text-align: center;
    }
    
    .submarine-icon {
        background: transparent !important;
        border: none !important;
        cursor: move;
    }
    
    .submarine-icon:hover {
        opacity: 0.8;
    }
    
    .distance-label {
        background: white;
        border: 1px solid #666;
        border-radius: 4px;
        padding: 2px 6px;
        font-size: 12px;
        white-space: nowrap;
    }
`;

// Função principal para gerenciar os navios no mapa
class ShipMapManager {
    constructor() {
        this.map = initializeMap();
        this.ships = new Map(); // Armazenar navios e seus marcadores
        this.lines = []; // Armazenar linhas entre navios
        this.submarine = null; // Marcador do submarino
    }

    // Adicionar ou atualizar submarino
    addSubmarine(submarineData) {
        // Remover submarino anterior se existir
        if (this.submarine) {
            this.submarine.remove();
        }

        this.submarine = addSubmarineToMap(this.map, submarineData);

        // Adicionar evento para atualizar linhas quando submarino for arrastado
        const self = this;
        this.submarine.on('dragend', function () {
            self.updateDistanceLines();
        });

        // Centralizar mapa no submarino
        this.map.setView([submarineData.latitude, submarineData.longitude], 12);

        // Atualizar linhas de distância para todos os alvos
        this.updateDistanceLines();

        return this.submarine;
    }

    // Obter posição atual do submarino
    getSubmarinePosition() {
        if (this.submarine) {
            const pos = this.submarine.getLatLng();
            return {
                latitude: pos.lat,
                longitude: pos.lng
            };
        }
        return null;
    }

    // Adicionar novo navio
    addShip(shipData) {
        const marker = addShipToMap(this.map, shipData);
        this.ships.set(shipData.id, {
            data: shipData,
            marker: marker
        });
        this.updateDistanceLines();
    }

    // Desenhar linha de distância entre submarino e um alvo
    drawLineToSubmarine(shipId) {
        const ship = this.ships.get(shipId);
        if (!ship || !this.submarine) return null;

        const submarinePos = this.submarine.getLatLng();
        const shipPos = ship.marker.getLatLng();

        // Desenhar linha (sem label de distância)
        const line = L.polyline(
            [[submarinePos.lat, submarinePos.lng], [shipPos.lat, shipPos.lng]],
            {
                color: '#FFD700',  // Dourado
                weight: 2,
                opacity: 0.6,
                dashArray: '5, 10'  // Linha tracejada
            }
        ).addTo(this.map);

        return { line };
    }

    // Atualizar todas as linhas de distância
    updateDistanceLines() {
        // Limpar linhas de distância anteriores
        if (this.distanceLines) {
            this.distanceLines.forEach(({ line }) => {
                if (line) line.remove();
            });
        }

        this.distanceLines = [];

        // Desenhar nova linha para cada navio até o submarino
        if (this.submarine) {
            this.ships.forEach((ship, shipId) => {
                const lineData = this.drawLineToSubmarine(shipId);
                if (lineData) {
                    this.distanceLines.push(lineData);
                }
            });
        }
    }

    // Remover navio
    removeShip(shipId) {
        const ship = this.ships.get(shipId);
        if (ship) {
            ship.marker.remove();
            this.ships.delete(shipId);
            this.updateConnections();
        }
    }

    // Atualizar conexões entre navios
    updateConnections() {
        // Limpar linhas existentes
        this.lines.forEach(line => line.remove());
        this.lines = [];

        // Desenhar novas linhas entre todos os navios
        const shipsArray = Array.from(this.ships.values());
        for (let i = 0; i < shipsArray.length; i++) {
            for (let j = i + 1; j < shipsArray.length; j++) {
                const line = drawLineBetweenShips(
                    this.map,
                    shipsArray[i].data,
                    shipsArray[j].data
                );
                this.lines.push(line);
            }
        }
    }

    // Centralizar mapa em um navio
    centerOnShip(shipId) {
        const ship = this.ships.get(shipId);
        if (ship) {
            this.map.setView([ship.data.latitude, ship.data.longitude], 12);
        }
    }

    // Obter informações de distância entre navios
    getDistanceMatrix() {
        const matrix = [];
        const ships = Array.from(this.ships.values());

        for (const ship1 of ships) {
            const distances = [];
            for (const ship2 of ships) {
                if (ship1 === ship2) {
                    distances.push(0);
                } else {
                    const distance = calculateDistance(
                        ship1.data.latitude, ship1.data.longitude,
                        ship2.data.latitude, ship2.data.longitude
                    );
                    distances.push(parseFloat(distance));
                }
            }
            matrix.push(distances);
        }

        return matrix;
    }
}
// Variável global para o gerenciador de mapa
let shipManager = null;

// Inicialização completa quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    // 1. Configurar sistema de horários
    const dataInput = document.getElementById('data');
    if (dataInput) {
        // Atualizar horários quando a data for alterada
        dataInput.addEventListener('change', atualizarHorariosDisponiveis);

        // Definir data mínima como hoje
        const hoje = new Date().toISOString().split('T')[0];
        dataInput.setAttribute('min', hoje);
    }

    // 2. Configurar sistema de mapa
    // Adicionar estilos
    const style = document.createElement('style');
    style.textContent = mapStyles;
    document.head.appendChild(style);

    // Criar elemento do mapa
    const mapDiv = document.createElement('div');
    mapDiv.id = 'map';
    const container = document.querySelector('.container');
    if (container) {
        container.appendChild(mapDiv);
    }

    // Inicializar gerenciador de mapa
    shipManager = new ShipMapManager();
    window.shipManager = shipManager;  // Disponibilizar globalmente

    // 3. Adicionar submarino automaticamente
    const addSubmarineBtn = document.createElement('button');
    addSubmarineBtn.textContent = '🎯 Atualizar Submarino no Mapa';
    addSubmarineBtn.className = 'button';
    addSubmarineBtn.style.marginTop = '10px';
    addSubmarineBtn.type = 'button';

    const subSection = document.querySelector('h5');
    if (subSection && subSection.textContent.includes('Posição Inicial do Submarino')) {
        subSection.parentElement.appendChild(addSubmarineBtn);
    }

    addSubmarineBtn.addEventListener('click', function () {
        const submarineData = {
            latitude: parseFloat(document.getElementById('sub-latitude').value) || -23.0000,
            longitude: parseFloat(document.getElementById('sub-longitude').value) || -43.0000,
            rumo: parseFloat(document.getElementById('sub-rumo').value) || 0,
            profundidade: parseFloat(document.getElementById('sub-profundidade').value) || 20
        };

        if (shipManager) {
            shipManager.addSubmarine(submarineData);
            alert('Submarino adicionado/atualizado no mapa! Você pode arrastar para mover.');
        }
    });

    // Adicionar submarino inicial automaticamente
    setTimeout(() => {
        const initialSubData = {
            latitude: parseFloat(document.getElementById('sub-latitude').value) || -23.0000,
            longitude: parseFloat(document.getElementById('sub-longitude').value) || -43.0000,
            rumo: parseFloat(document.getElementById('sub-rumo').value) || 0,
            profundidade: parseFloat(document.getElementById('sub-profundidade').value) || 20
        };

        if (shipManager) {
            shipManager.addSubmarine(initialSubData);
        }
    }, 1000);
});

// No seu código existente de adicionar navio
function adicionarNavio() {
    const navio = {
        id: Date.now(), // ID único
        nome: document.getElementById('nomeNavio').value,
        tipo: document.getElementById('tipoNavio').value,
        latitude: parseFloat(document.getElementById('latitude').value),
        longitude: parseFloat(document.getElementById('longitude').value)
    };

    // Adicionar ao mapa se o gerenciador estiver disponível
    if (shipManager) {
        shipManager.addShip(navio);
    }

    // Seu código existente para adicionar o navio à interface
}


