// Configuração inicial do mapa
let map;
let marker;

document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    setupFormValidation();
    setupDateConstraints();
    initializeEventListeners();
});

function initializeMap() { 
    const initialCoords = [-22.928067598606273, -43.851892782635]; 
    map = L.map('map').setView(initialCoords, 15); 

    // Adiciona os tiles do OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { 
        attribution: '© OpenStreetMap contributors' 
    }).addTo(map); 

    // Criar ícone personalizado
    const submarineIcon = L.divIcon({
        className: 'custom-marker', // Classe personalizada para estilização
        html: '<img src="images/ships/submarineIcon.png" class="rotatable-icon">',
        iconSize: [40, 40], 
        iconAnchor: [20, 20]
    });
    
    // Criar marcador com o ícone personalizado
    marker = L.marker(initialCoords, { 
        draggable: true, 
        icon: submarineIcon 
    }).addTo(map);

    
    
    // Adicionar evento de arraste finalizado 
    marker.on('dragend', function(event) { 
        const position = marker.getLatLng(); 
        updateFormCoordinates(position.lat, position.lng); 
    }); 
}

function updateFormCoordinates(lat, lon) {
    document.getElementById('lat-degrees').value = Math.floor(Math.abs(lat));
    document.getElementById('lat-minutes').value = Math.floor((Math.abs(lat) * 60) % 60);
    document.getElementById('lat-seconds').value = Math.floor((Math.abs(lat) * 3600) % 60);
    document.getElementById('lat-direction').value = lat >= 0 ? 'N' : 'S';

    document.getElementById('lon-degrees').value = Math.floor(Math.abs(lon));
    document.getElementById('lon-minutes').value = Math.floor((Math.abs(lon) * 60) % 60);
    document.getElementById('lon-seconds').value = Math.floor((Math.abs(lon) * 3600) % 60);
    document.getElementById('lon-direction').value = lon >= 0 ? 'E' : 'W';
}

// Função para atualizar a rotação do marcador
function updateMarkerRotation(rumo){
    const iconElement = document.querySelector('.rotatable-icon');
    if (iconElement) {
        iconElement.style.transform = `rotate(${rumo}deg)`;
    }
}

// Configuração de validações do formulário
function setupFormValidation() {
    const form = document.getElementById('agendamentoForm');
    
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        if (validateForm()) {
            baixarFormulario();
        }
    });
}

// Validação do formulário
function validateForm() {
    const requiredFields = document.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            markFieldAsInvalid(field);
            isValid = false;
        } else {
            markFieldAsValid(field);
        }
    });

    return isValid;
}

function markFieldAsInvalid(field) {
    field.classList.add('invalid');
    let errorMessage = field.nextElementSibling;
    if (!errorMessage || !errorMessage.classList.contains('error-message')) {
        errorMessage = document.createElement('div');
        errorMessage.classList.add('error-message');
        field.parentNode.insertBefore(errorMessage, field.nextSibling);
    }
    errorMessage.textContent = `Campo ${field.labels[0].textContent.replace('*', '')} é obrigatório`;
}

function markFieldAsValid(field) {
    field.classList.remove('invalid');
    const errorMessage = field.nextElementSibling;
    if (errorMessage && errorMessage.classList.contains('error-message')) {
        errorMessage.remove();
    }
}

// Configuração de restrições de data
function setupDateConstraints() {
    const dataInput = document.getElementById('data');
    const today = new Date();
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 6);
    
    dataInput.min = today.toISOString().split('T')[0];
    dataInput.max = maxDate.toISOString().split('T')[0];
}

// Inicialização de event listeners
function initializeEventListeners() {
    document.getElementById('update-map').addEventListener('click', updateMapLocation);
    document.querySelector('.btn-adicionar-navio').addEventListener('click', criarNovoNavioAlvo);
    setupCoordinateListeners();
}

function setupCoordinateListeners() {
    const coordInputs = [
        'lat-degrees', 'lat-minutes', 'lat-seconds', 'lat-direction',
        'lon-degrees', 'lon-minutes', 'lon-seconds', 'lon-direction'
    ];

    coordInputs.forEach(id => {
        document.getElementById(id).addEventListener('change', validateCoordinates);
    });
}

function validateCoordinates() {
    const latDeg = parseFloat(document.getElementById('lat-degrees').value) || 0;
    const latMin = parseFloat(document.getElementById('lat-minutes').value) || 0;
    const latSec = parseFloat(document.getElementById('lat-seconds').value) || 0;
    const latDir = document.getElementById('lat-direction').value;

    const lonDeg = parseFloat(document.getElementById('lon-degrees').value) || 0;
    const lonMin = parseFloat(document.getElementById('lon-minutes').value) || 0;
    const lonSec = parseFloat(document.getElementById('lon-seconds').value) || 0;
    const lonDir = document.getElementById('lon-direction').value;

    if (
        latDeg > 90 || latDeg < 0 ||
        lonDeg > 180 || lonDeg < 0 ||
        latMin >= 60 || lonMin >= 60 ||
        latSec >= 60 || lonSec >= 60
    ) {
        alert('Erro: As coordenadas inseridas são inválidas.');
        return false;
    }

    return true;
}


function updateMapLocation() {
    console.log('Latitude:', lat);
    console.log('Longitude:', lon);

    if (!validateCoordinates()) return;

    const lat = convertToDecimalDegrees(
        document.getElementById('lat-degrees').value,
        document.getElementById('lat-minutes').value,
        document.getElementById('lat-seconds').value,
        document.getElementById('lat-direction').value
    );

    const lon = convertToDecimalDegrees(
        document.getElementById('lon-degrees').value,
        document.getElementById('lon-minutes').value,
        document.getElementById('lon-seconds').value,
        document.getElementById('lon-direction').value
    );

    // Verifica se os valores são válidos
    if (isNaN(lat) || isNaN(lon)) {
        alert('Erro: As coordenadas inseridas são inválidas.');
        return;
    }

    marker.setLatLng([lat, lon]);
    map.setView([lat, lon], 12);
}

function convertToDecimalDegrees(degrees, minutes, seconds, direction) {
    degrees = parseFloat(degrees) || 0;
    minutes = parseFloat(minutes) || 0;
    seconds = parseFloat(seconds) || 0;

    let dd = degrees + minutes / 60 + seconds / 3600;
    if (direction === 'S' || direction === 'W') dd = -dd;

    return dd;
}


function criarNovoNavioAlvo() {
    const naviosContainer = document.getElementById('naviosDisponiveis');
    const navioId = naviosContainer.children.length + 1;

    const navioHTML = `
        <div class="navio-alvo" id="navio-${navioId}">
            <h4>Alvo ${navioId}</h4>
            <div class="form-grid">
                <div class="form-field">
                    <label>Tipo de Navio</label>
                    <select name="tipo-navio-${navioId}">
                        <option value="MERCANTE">Mercante</option>
                        <option value="GUERRA">Navio de Guerra</option>
                        <option value="PESQUEIRO">Pesqueiro</option>
                    </select>
                </div>
                <div class="form-field">
                    <label>Velocidade (nós)</label>
                    <input type="number" name="velocidade-navio-${navioId}" min="0" max="30">
                </div>
                <div class="form-field">
                    <label>Rumo</label>
                    <input type="number" name="rumo-navio-${navioId}" min="0" max="359">
                </div>
                <button type="button" class="btn-remover" onclick="removerNavioAlvo(${navioId})">
                    <i class="fas fa-trash"></i> Remover
                </button>
            </div>
        </div>
    `;

    naviosContainer.insertAdjacentHTML('beforeend', navioHTML);
}

function removerNavioAlvo(id) {
    const navio = document.getElementById(`navio-${id}`);
    navio.remove();
}

// Geração do PDF
function baixarFormulario() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text('Formulário de Agendamento de Simulador', 20, 20);

    const dados = coletarDadosFormulario();

    let yPos = 40;
    for (const chave in dados) {
        if (dados.hasOwnProperty(chave)) {
            if (yPos > 270) {
                doc.addPage();
                yPos = 20;
            }
            doc.setFontSize(12);
            doc.text(`${chave}: ${Array.isArray(dados[chave]) ? dados[chave].join(', ') : dados[chave]}`, 20, yPos);
            yPos += 10;
        }
    }

    doc.save('agendamento-simulador.pdf');
}

function coletarDadosFormulario() {
    const form = document.getElementById('agendamentoForm');
    const dados = {};

    function getFieldValue(element) {
        if (element.type === 'select-multiple') {
            const selectedOptions = Array.from(element.selectedOptions).map(option => option.value);
            return selectedOptions.length > 0 ? selectedOptions : '';
        } else if (element.type === 'checkbox') {
            return element.checked;
        } else {
            return element.value;
        }
    }

        // Itera sobre todos os campos do formulário
        for (let i = 0; i < form.elements.length; i++) {
            const element = form.elements[i];
    
            // Ignora botões e campos sem nome
            if (element.type !== 'button' && element.type !== 'submit' && element.name) {
                dados[element.labels[0].textContent.replace('*', '').trim()] = getFieldValue(element);
            }
        }
    
        // Coleta dados dos navios-alvo
        const naviosAlvo = [];
        const naviosContainer = document.getElementById('naviosDisponiveis');
        for (const navio of naviosContainer.children) {
            const navioDados = {};
            for (const elemento of navio.querySelectorAll('input, select')) {
                navioDados[elemento.labels[0].textContent.trim()] = elemento.value;
            }
            naviosAlvo.push(navioDados);
        }
        if (naviosAlvo.length > 0) {
            dados['Navios Alvo'] = naviosAlvo;
        }
    
        return dados;
    }
    