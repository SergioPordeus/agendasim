# AgendaSim — Agendamento de Simulador de Submarinos

Sistema web para agendar treinamentos nos simuladores de submarinos da Marinha do Brasil (SIMSUP e SIMTAC) e configurar o cenário do exercício em um mapa interativo, gerando ao final um PDF com todos os dados do agendamento.

Projeto piloto desenvolvido a partir da experiência prática no Departamento de Treinadores e Simuladores do CIAMA, em Itaguaí (RJ), onde o agendamento e a montagem do cenário eram feitos de forma manual.

## Demonstração ao vivo

- **AWS S3 (us-east-2):** http://agendasim-sergio-lab-2026.s3-website.us-east-2.amazonaws.com
- **GitHub Pages:** https://sergiopordeus.github.io/agendasim/

A demonstração usa apenas dados fictícios. Quem testar pode deixar nome, e-mail e sugestões pelo botão **"Deixar feedback"** na página.

## O problema

Para cada treinamento no simulador, era preciso registrar quem vai treinar, em qual simulador, em que data e horário, e ainda descrever o cenário do exercício: posição inicial do submarino, navios-alvo, rumos, distâncias e condições ambientais. Sem uma ferramenta, essas informações ficavam espalhadas e a configuração do cenário dependia de descrições em texto, difíceis de visualizar.

## O que o sistema faz

- **Formulário de agendamento** — tipo de simulador (SIMSUP/SIMTAC), Organização Militar, data, horários disponíveis conforme a data escolhida, número de participantes, ramal de contato e responsável pelo agendamento.
- **Configuração do cenário** — tipo de operação (costeira, oceânica, portuária ou em estreito), nível de dificuldade, posição inicial do submarino (latitude, longitude, rumo e profundidade) e condições ambientais (estado do mar, visibilidade, período do dia e correntes).
- **Mapa interativo (Leaflet + OpenStreetMap)** — o submarino e os navios-alvo são posicionados arrastando os marcadores no mapa, com ícone próprio para cada tipo de navio (fragatas, corvetas, patrulhas, petroleiros, rebocadores, aeronaves etc.).
- **Cálculos de navegação** — marcação e distância em jardas entre o submarino e cada alvo, recalculadas automaticamente ao mover os marcadores, com linhas de marcação desenhadas no mapa e tooltips com os dados de cada alvo.
- **Seleção de alvos dinâmica** — adicionar e remover navios-alvo, com campos específicos por tipo de navio e pré-visualização da imagem.
- **Geração de PDF** — ao finalizar, o sistema gera um documento em PDF (jsPDF) com o agendamento completo e a configuração do cenário, pronto para arquivar ou imprimir.

## Tecnologias

- HTML5 e CSS3
- JavaScript puro (sem framework)
- [Leaflet](https://leafletjs.com/) para o mapa interativo, com tiles do OpenStreetMap
- [jsPDF](https://github.com/parallax/jsPDF) para a geração do PDF
- Font Awesome para os ícones

## Como rodar

Não precisa instalar nada. Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/SergioPordeus/agendasim.git
cd agendasim
# abra o index.html no navegador
```

> É necessária conexão com a internet para carregar o mapa e as bibliotecas (Leaflet, jsPDF e Font Awesome são carregados via CDN).

## Estrutura do projeto

```
agendasim/
├── index.html      # Página principal (formulário + mapa)
├── script.js       # Lógica do sistema: formulário, mapa, cálculos e PDF
├── styles.css      # Estilos da página
├── images/
│   └── ships/      # Ícones dos navios e aeronaves usados no mapa
├── docs/           # Anotações de desenvolvimento (mapa, ícones, correções)
└── legado/         # Versões antigas e páginas de teste, guardadas para referência
```

## O que aprendi com este projeto

- Transformar um processo real de trabalho em um sistema: levantar requisitos com quem usa, não só programar.
- Trabalhar com mapas interativos: marcadores arrastáveis, ícones rotacionados pelo rumo e linhas entre pontos.
- Cálculos geográficos no navegador: marcação e distância entre coordenadas.
- Gerar documentos em PDF direto no navegador, sem servidor.
- A importância de organizar o repositório: código, documentação e versões antigas separados, com um README que explica o projeto.

## Autor

**Sérgio Pordeus** — Técnico em Eletrônica da Marinha do Brasil, com experiência em manutenção e operação de simuladores de submarinos da classe Riachuelo, em transição para a área de Cloud e infraestrutura.

- GitHub: [@SergioPordeus](https://github.com/SergioPordeus)

## Direitos autorais

Copyright © 2026 Sergio Ricardo Pordeus Pereira. Todos os direitos reservados. Este é um projeto piloto protegido pela Lei nº 9.609/1998 (Lei do Software); o acesso público ao repositório é apenas para demonstração e avaliação, sem licença de uso, cópia ou exploração. Veja o arquivo [LICENSE](LICENSE).

Imagens dos navios: fotos oficiais da Marinha do Brasil sob licença livre, créditos em [docs/creditos-imagens.md](docs/creditos-imagens.md).
