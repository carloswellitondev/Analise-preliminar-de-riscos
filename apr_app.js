// --- CATÁLOGOS PADRÃO (FALLBACK / SEED) ---

const DEFAULT_PASSOS_CATALOG = [
    { id: "passo_inspecao", passo: "Inspeção visual prévia do local de trabalho e equipamentos", recursos: "Rádio transmissor, prancheta, lanterna", ordem: 1, ativo: true },
    { id: "passo_altura", passo: "Acesso e permanência em estruturas elevadas ou plataformas", recursos: "Cinto tipo paraquedista com 2 talabartes, trava-quedas, linha de vida", ordem: 2, ativo: true },
    { id: "passo_bloqueio", passo: "Desenergização, teste de ausência de tensão e bloqueio LOTO de fontes de energia", recursos: "Cadeado de bloqueio, garra plástica, cartão de identificação, detector de tensão", ordem: 3, ativo: true },
    { id: "passo_mecanica", passo: "Intervenção mecânica em equipamentos (troca de peças, regulagem, reaperto)", recursos: "Jogo de chaves combinadas, marteleiro, talha manual, torquímetro", ordem: 4, ativo: true },
    { id: "passo_quente", passo: "Execução de corte e solda a quente", recursos: "Máscara de solda, biombos antichama, extintor de incêndio PQS/Água, jaqueta de vaqueta", ordem: 5, ativo: true },
    { id: "passo_carga", passo: "Içamento e movimentação de cargas pesadas com munck ou guindaste", recursos: "Cintas de poliéster com laudo, manilhas, cabos de guia, rádio de comunicação", ordem: 6, ativo: true },
    { id: "passo_limpeza", passo: "Organização, limpeza final da área e descarte correto de resíduos industriais", recursos: "Vassoura, saco de lixo industrial, tambores de coleta seletiva", ordem: 7, ativo: true }
];

const DEFAULT_AREAS_CATALOG = [
    { id: "area_rejeitos", nome: "Área de Rejeitos", icone: "fa-solid fa-water", ordem: 1, ativo: true },
    { id: "area_planta", nome: "Planta de beneficiamento", icone: "fa-solid fa-industry", ordem: 2, ativo: true },
    { id: "area_patio", nome: "Pátio de estocagem", icone: "fa-solid fa-cubes-stacked", ordem: 3, ativo: true },
    { id: "area_sala_eletrica", nome: "Sala elétrica – CCM", icone: "fa-solid fa-bolt", ordem: 4, ativo: true },
    { id: "area_subestacoes", nome: "Subestações", icone: "fa-solid fa-tower-broadcast", ordem: 5, ativo: true },
    { id: "area_lavra", nome: "Área da lavra", icone: "fa-solid fa-mountain", ordem: 6, ativo: true },
    { id: "area_posto", nome: "Posto de combustível", icone: "fa-solid fa-gas-pump", ordem: 7, ativo: true }
];

const DEFAULT_PT_CATALOG = [
    { id: "pt_quente", nome: "Trabalho a quente", icone: "fa-solid fa-fire", ordem: 1, ativo: true },
    { id: "pt_altura", nome: "Trabalho em altura", icone: "fa-solid fa-stairs", ordem: 2, ativo: true },
    { id: "pt_explosivos", nome: "Explosivos", icone: "fa-solid fa-burst", ordem: 3, ativo: true },
    { id: "pt_energias", nome: "Energias perigosas", icone: "fa-solid fa-bolt", ordem: 4, ativo: true },
    { id: "pt_quimicos", nome: "Sustância químicas e perigosas", icone: "fa-solid fa-flask-vial", ordem: 5, ativo: true },
    { id: "pt_escavacao", nome: "Escavação", icone: "fa-solid fa-person-digging", ordem: 6, ativo: true },
    { id: "pt_carga", nome: "Movimentação de carga", icone: "fa-solid fa-arrows-up-to-line", ordem: 7, ativo: true },
    { id: "pt_confinado", nome: "Espaço Confinado", icone: "fa-solid fa-dungeon", ordem: 8, ativo: true }
];

const DEFAULT_EPIS_CATALOG = [
    // EPIs
    { id: "epi_botina_seg", tipo: "EPI", nome: "Botina de segurança", icone: "fa-solid fa-shoe-prints", obrigatorioPadrao: true, ordem: 1, ativo: true },
    { id: "epi_botina_pvc", tipo: "EPI", nome: "Botina de PVC", icone: "fa-solid fa-shoe-prints", obrigatorioPadrao: false, ordem: 2, ativo: true },
    { id: "epi_capacete", tipo: "EPI", nome: "Capacete com jugular", icone: "fa-solid fa-hard-hat", obrigatorioPadrao: true, ordem: 3, ativo: true },
    { id: "epi_oculos_protecao", tipo: "EPI", nome: "Óculos de proteção / incolor / escuro", icone: "fa-solid fa-glasses", obrigatorioPadrao: true, ordem: 4, ativo: true },
    { id: "epi_oculos_sobrepor", tipo: "EPI", nome: "Óculos sobrepor", icone: "fa-solid fa-glasses", obrigatorioPadrao: false, ordem: 5, ativo: true },
    { id: "epi_oculos_ampla", tipo: "EPI", nome: "Óculos de Ampla Visão", icone: "fa-solid fa-eye", obrigatorioPadrao: false, ordem: 6, ativo: true },
    { id: "epi_protetor_facial", tipo: "EPI", nome: "Protetor Facial", icone: "fa-solid fa-head-side-mask", obrigatorioPadrao: false, ordem: 7, ativo: true },
    { id: "epi_mascara_solda", tipo: "EPI", nome: "Máscara de solda", icone: "fa-solid fa-mask", obrigatorioPadrao: false, ordem: 8, ativo: true },
    { id: "epi_protetor_auditivo", tipo: "EPI", nome: "Protetor Auditivo", icone: "fa-solid fa-ear-deaf", obrigatorioPadrao: true, ordem: 9, ativo: true },
    { id: "epi_resp_semifacial", tipo: "EPI", nome: "Respirador semifacial", icone: "fa-solid fa-head-side-mask", obrigatorioPadrao: false, ordem: 10, ativo: true },
    { id: "epi_resp_poeira", tipo: "EPI", nome: "Respirador Contra Poeira", icone: "fa-solid fa-mask-ventilator", obrigatorioPadrao: false, ordem: 11, ativo: true },
    { id: "epi_perneira", tipo: "EPI", nome: "Perneira / Raspa / PVC", icone: "fa-solid fa-socks", obrigatorioPadrao: false, ordem: 12, ativo: true },
    { id: "epi_luva_raspa", tipo: "EPI", nome: "Luva de raspa", icone: "fa-solid fa-hand", obrigatorioPadrao: false, ordem: 13, ativo: true },
    { id: "epi_luva_vaqueta", tipo: "EPI", nome: "Luva de Vaqueta", icone: "fa-solid fa-mitten", obrigatorioPadrao: true, ordem: 14, ativo: true },
    { id: "epi_luva_pvc", tipo: "EPI", nome: "Luva de PVC", icone: "fa-solid fa-hand", obrigatorioPadrao: false, ordem: 15, ativo: true },
    { id: "epi_luva_nitrilica", tipo: "EPI", nome: "Luva nitrílica", icone: "fa-solid fa-hand-holding-medical", obrigatorioPadrao: false, ordem: 16, ativo: true },
    { id: "epi_luva_anticorte", tipo: "EPI", nome: "Luva anti corte", icone: "fa-solid fa-hand-fist", obrigatorioPadrao: false, ordem: 17, ativo: true },
    { id: "epi_luva_cobertura", tipo: "EPI", nome: "Luva de cobertura / elétrica", icone: "fa-solid fa-hand-sparkles", obrigatorioPadrao: false, ordem: 18, ativo: true },
    { id: "epi_luva_300v", tipo: "EPI", nome: "Luva para 300V", icone: "fa-solid fa-hand-sparkles", obrigatorioPadrao: false, ordem: 19, ativo: true },
    { id: "epi_luva_alta_tensao", tipo: "EPI", nome: "Luva isolante de alta tensão", icone: "fa-solid fa-bolt", obrigatorioPadrao: false, ordem: 20, ativo: true },
    { id: "epi_mangote_couro", tipo: "EPI", nome: "Mangote de Couro", icone: "fa-solid fa-shield", obrigatorioPadrao: false, ordem: 21, ativo: true },
    { id: "epi_avental_couro", tipo: "EPI", nome: "Avental de Couro", icone: "fa-solid fa-shirt", obrigatorioPadrao: false, ordem: 22, ativo: true },
    { id: "epi_jaqueta_vaqueta", tipo: "EPI", nome: "Jaqueta de couro vagueta", icone: "fa-solid fa-vest", obrigatorioPadrao: false, ordem: 23, ativo: true },
    { id: "epi_capa_chuva", tipo: "EPI", nome: "Capa de chuva", icone: "fa-solid fa-cloud-rain", obrigatorioPadrao: false, ordem: 24, ativo: true },
    { id: "epi_balaclava", tipo: "EPI", nome: "Balaclava", icone: "fa-solid fa-user-ninja", obrigatorioPadrao: false, ordem: 25, ativo: true },
    { id: "epi_cinto_2_talabartes", tipo: "EPI", nome: "Cinto de Segurança com 2 talabartes", icone: "fa-solid fa-ring", obrigatorioPadrao: false, ordem: 26, ativo: true },
    { id: "epi_talabarte_corda", tipo: "EPI", nome: "Talabarte em corda", icone: "fa-solid fa-link", obrigatorioPadrao: false, ordem: 27, ativo: true },
    { id: "epi_arco_classe2", tipo: "EPI", nome: "Roupa p/ proteção arco elétrico classe 2", icone: "fa-solid fa-user-shield", obrigatorioPadrao: false, ordem: 28, ativo: true },
    { id: "epi_arco_classe4", tipo: "EPI", nome: "Roupa p/ proteção arco elétrico classe 4", icone: "fa-solid fa-shield-virus", obrigatorioPadrao: false, ordem: 29, ativo: true },
    { id: "epi_capuz_classe4", tipo: "EPI", nome: "Capuz Classe 4", icone: "fa-solid fa-user-astronaut", obrigatorioPadrao: false, ordem: 30, ativo: true },

    // EPCs
    { id: "epc_trava_quedas", tipo: "EPC", nome: "Trava quedas", icone: "fa-solid fa-person-falling", obrigatorioPadrao: false, ordem: 31, ativo: true },
    { id: "epc_anel_ancoragem", tipo: "EPC", nome: "Anel de ancoragem", icone: "fa-solid fa-circle-dot", obrigatorioPadrao: false, ordem: 32, ativo: true },
    { id: "epc_linha_vida", tipo: "EPC", nome: "Linha de vida", icone: "fa-solid fa-route", obrigatorioPadrao: false, ordem: 33, ativo: true },
    { id: "epc_guarda_corpo", tipo: "EPC", nome: "Guarda corpo e corrimão", icone: "fa-solid fa-grip-lines", obrigatorioPadrao: false, ordem: 34, ativo: true },
    { id: "epc_cones", tipo: "EPC", nome: "Cones", icone: "fa-solid fa-traffic-light", obrigatorioPadrao: false, ordem: 35, ativo: true },
    { id: "epc_tela_tapume", tipo: "EPC", nome: "Tela tapume", icone: "fa-solid fa-border-all", obrigatorioPadrao: false, ordem: 36, ativo: true },
    { id: "epc_pontaletes", tipo: "EPC", nome: "Pontaletes", icone: "fa-solid fa-bars", obrigatorioPadrao: false, ordem: 37, ativo: true },
    { id: "epc_ventilacao", tipo: "EPC", nome: "Sistemas de ventilação/exaustão", icone: "fa-solid fa-fan", obrigatorioPadrao: false, ordem: 38, ativo: true },
    { id: "epc_extintores", tipo: "EPC", nome: "Extintores e sistemas de combate a incêndio", icone: "fa-solid fa-fire-extinguisher", obrigatorioPadrao: false, ordem: 39, ativo: true },
    { id: "epc_aterramento", tipo: "EPC", nome: "Sistema de aterramento", icone: "fa-solid fa-diagram-project", obrigatorioPadrao: false, ordem: 40, ativo: true },
    { id: "epc_dispositivos", tipo: "EPC", nome: "Dispositivos elétricos", icone: "fa-solid fa-plug", obrigatorioPadrao: false, ordem: 41, ativo: true },
    { id: "epc_cadeado_loto", tipo: "EPC", nome: "Cadeado de segurança / Bloqueio LOTO", icone: "fa-solid fa-lock", obrigatorioPadrao: false, ordem: 42, ativo: true },
    { id: "epc_detector_tensao", tipo: "EPC", nome: "Detector de Tensão / Ferramenta Isolante", icone: "fa-solid fa-tower-broadcast", obrigatorioPadrao: false, ordem: 43, ativo: true }
];

const DEFAULT_RISK_CATALOG = [
    {
        id: "afogamento",
        risco: "Afogamento",
        efeito: "Asfixia, perda de consciência e morte.",
        controles: "Isolamento da área; sinalização; acesso restrito; monitoramento da atmosfera; ventilação adequada; treinamento e plano de emergência.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-water",
        ordem: 1,
        ativo: true
    },
    {
        id: "movimentacao_carga",
        risco: "Movimentação de carga",
        efeito: "Esmagamento, queda de carga, fatalidade",
        controles: "Inspeção de equipamentos e acessórios de içamento; respeitar capacidade de carga; isolamento da área; proibir permanência sob carga suspensa; treinamento dos envolvidos.",
        categoria: "altura",
        catNome: "Altura & Quedas",
        icone: "fa-solid fa-arrows-up-to-line",
        ordem: 2,
        ativo: true
    },
    {
        id: "produtos_quimicos",
        risco: "Produtos químicos",
        efeito: "Queimaduras, intoxicação, desmaios",
        controles: "Armazenamento adequado; FISPQ disponível; ventilação; uso de EPI adequado; sinalização; treinamento e procedimentos para emergência.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-flask-vial",
        ordem: 3,
        ativo: true
    },
    {
        id: "arco_eletrico",
        risco: "Arco elétrico",
        efeito: "Queimaduras e lesões",
        controles: "Uso de EPI; proteção coletiva; inspeção dos equipamentos; treinamento e procedimentos operacionais.",
        categoria: "eletrico",
        catNome: "Elétricos",
        icone: "fa-solid fa-bolt-lightning",
        ordem: 4,
        ativo: true
    },
    {
        id: "atropelamento",
        risco: "Atropelamento",
        efeito: "Lesões graves ou fatais",
        controles: "Isolamento e sinalização da área; cumprimento de procedimentos; inspeções; treinamento; uso de EPI e EPC.",
        categoria: "veiculos",
        catNome: "Veículos & Trânsito",
        icone: "fa-solid fa-person-falling",
        ordem: 5,
        ativo: true
    },
    {
        id: "barragens_estruturas",
        risco: "Barragens/estruturas",
        efeito: "Ruptura, inundação, soterramento",
        controles: "Inspeção e monitoramento da estrutura; controle de acesso; sinalização; plano de emergência e evacuação.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-archway",
        ordem: 6,
        ativo: true
    },
    {
        id: "choque_eletrico",
        risco: "Choque elétrico ou curto-circuito",
        efeito: "Queimaduras, choque elétrico",
        controles: "Desenergização; bloqueio e etiquetagem; aterramento; inspeção das instalações; acesso somente por profissionais autorizados; uso de EPI adequado.",
        categoria: "eletrico",
        catNome: "Elétricos",
        icone: "fa-solid fa-bolt",
        ordem: 7,
        ativo: true
    },
    {
        id: "colisao_veiculos",
        risco: "Colisão entre veículos/equipamentos",
        efeito: "Lesões, danos materiais",
        controles: "Inspeção dos equipamentos; manutenção preventiva; sinalização; treinamento e cumprimento dos procedimentos operacionais.",
        categoria: "veiculos",
        catNome: "Veículos & Trânsito",
        icone: "fa-solid fa-car-burst",
        ordem: 8,
        ativo: true
    },
    {
        id: "contato_partes_moveis",
        risco: "Contato com partes móveis",
        efeito: "Cortes, amputações, esmagamentos",
        controles: "Proteções de partes móveis; bloqueio de energia; manutenção segura; ferramentas adequadas; treinamento; proibição de intervenção com equipamento em movimento.",
        categoria: "mecanico",
        catNome: "Mecânicos & Físicos",
        icone: "fa-solid fa-gears",
        ordem: 9,
        ativo: true
    },
    {
        id: "desmoronamento",
        risco: "Desmoronamento",
        efeito: "Soterramento, esmagamento",
        controles: "Monitoramento de taludes; inspeções geotécnicas; controle de acesso; sinalização; afastamento de áreas instáveis; plano de emergência.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-hill-rockslide",
        ordem: 10,
        ativo: true
    },
    {
        id: "espaco_confinado",
        risco: "Espaço Confinado",
        efeito: "Asfixia, intoxicação",
        controles: "Monitoramento atmosférico; ventilação; controle de fontes de gases; uso de proteção respiratória quando aplicável; treinamento e emergência.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-dungeon",
        ordem: 11,
        ativo: true
    },
    {
        id: "estresse_fadiga",
        risco: "Estresse, fadiga mental",
        efeito: "Desatenção e desconforto.",
        controles: "Procedimento Operacional / Treinamento e Reciclagem / EPI",
        categoria: "ergonomico",
        catNome: "Ergonômicos & Biológicos",
        icone: "fa-solid fa-brain",
        ordem: 12,
        ativo: true
    },
    {
        id: "explosao",
        risco: "Explosão",
        efeito: "Queimaduras, intoxicação",
        controles: "Controle de exposição; ventilação; armazenamento adequado; FISPQ; EPI; treinamento e procedimentos de emergência.",
        categoria: "mecanico",
        catNome: "Mecânicos & Físicos",
        icone: "fa-solid fa-burst",
        ordem: 13,
        ativo: true
    },
    {
        id: "animais_peconhentos",
        risco: "Exposição a animais peçonhentos",
        efeito: "Picada e envenenamento ou intoxicação",
        controles: "Limpeza e organização das áreas; controle de vegetação e pragas; inspeção de locais; uso de EPI; orientação sobre animais peçonhentos; procedimento de emergência.",
        categoria: "ergonomico",
        catNome: "Ergonômicos & Biológicos",
        icone: "fa-solid fa-spider",
        ordem: 14,
        ativo: true
    },
    {
        id: "agentes_biologicos",
        risco: "Exposição a agentes biológicos: contato/ingestão/inalação com vírus, bactérias, parasitas e fungos",
        efeito: "Doenças infecto-contagiosas",
        controles: "Higienização das instalações; limpeza e desinfecção; disponibilização de água potável; higiene das mãos; vacinação quando aplicável.",
        categoria: "ergonomico",
        catNome: "Ergonômicos & Biológicos",
        icone: "fa-solid fa-bacterium",
        ordem: 15,
        ativo: true
    },
    {
        id: "condicoes_climaticas",
        risco: "Exposição a condições climáticas adversas",
        efeito: "Quedas, redução da visibilidade",
        controles: "Iluminação adequada; sinalização; redução de velocidade; limpeza das vias; uso de iluminação auxiliar; manutenção das condições das vias.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-cloud-bolt",
        ordem: 16,
        ativo: true
    },
    {
        id: "gases_vapores",
        risco: "Exposição a gases e vapores",
        efeito: "Doenças respiratórias, intoxicação e asfixia",
        controles: "Controle de poeira e gases; ventilação; umidificação das vias quando aplicável; monitoramento ambiental; proteção respiratória; manutenção dos equipamentos.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-smog",
        ordem: 17,
        ativo: true
    },
    {
        id: "poeira",
        risco: "Exposição a poeira",
        efeito: "Alergias, irritação de pele e doenças respiratórias",
        controles: "Controle da exposição; ventilação; higiene; EPI adequado; armazenamento correto de produtos; FISPQ e treinamento.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-wind",
        ordem: 18,
        ativo: true
    },
    {
        id: "radiacao_ondas",
        risco: "Exposição à radiação/ondas",
        efeito: "Ionizante: queimadura, distúrbios genéticos, câncer. Não ionizante: queimadura, dermatoses, câncer de pele, insolação.",
        controles: "Controle e redução do tempo de exposição; afastamento da fonte; barreiras/proteções; sinalização; EPI adequado; monitoramento da exposição.",
        categoria: "mecanico",
        catNome: "Mecânicos & Físicos",
        icone: "fa-solid fa-radiation",
        ordem: 19,
        ativo: true
    },
    {
        id: "radiacao_nao_ionizante",
        risco: "Exposição à radiação não ionizante",
        efeito: "Irritação/lesões na pele e nos olhos.",
        controles: "Proteção contra exposição; uso de óculos/protetor facial; vestimenta adequada; proteção solar quando aplicável; higiene e treinamento.",
        categoria: "mecanico",
        catNome: "Mecânicos & Físicos",
        icone: "fa-solid fa-sun",
        ordem: 20,
        ativo: true
    },
    {
        id: "calor_temperaturas",
        risco: "Exposição a temperaturas / emissão de calor",
        efeito: "Desidratação, mal-estar, queimadura",
        controles: "Hidratação; pausas em local protegido; proteção contra exposição solar; vestimenta adequada; protetor solar; controle das condições climáticas.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-temperature-high",
        ordem: 21,
        ativo: true
    },
    {
        id: "umidade",
        risco: "Exposição a umidade",
        efeito: "Desconforto, irritação da pele e doenças respiratórias.",
        controles: "Controle da umidade; ventilação; manutenção das instalações; vestimentas adequadas; higiene e acompanhamento das condições ambientais.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-droplet",
        ordem: 22,
        ativo: true
    },
    {
        id: "ruido",
        risco: "Exposição ao ruído",
        efeito: "Perda Auditiva, perturbações do SNC, estresse, aumento da pressão arterial, modificação do ritmo cardíaco.",
        controles: "Controle da fonte de ruído; manutenção dos equipamentos; isolamento acústico quando possível; redução do tempo de exposição; proteção auditiva.",
        categoria: "mecanico",
        catNome: "Mecânicos & Físicos",
        icone: "fa-solid fa-volume-high",
        ordem: 23,
        ativo: true
    },
    {
        id: "trabalho_repetitivo",
        risco: "Trabalho repetitivo",
        efeito: "Fadiga muscular, desconforto e lesões musculoesqueléticas.",
        controles: "Adequação ergonômica do posto; pausas; alternância de atividades.",
        categoria: "ergonomico",
        catNome: "Ergonômicos & Biológicos",
        icone: "fa-solid fa-arrows-rotate",
        ordem: 24,
        ativo: true
    },
    {
        id: "falta_comunicacao",
        risco: "Falta de comunicação",
        efeito: "Acidentes durante operações",
        controles: "Procedimentos operacionais; comunicação entre equipes; sinalização; treinamento; inspeção e manutenção dos equipamentos.",
        categoria: "ergonomico",
        catNome: "Ergonômicos & Biológicos",
        icone: "fa-solid fa-walkie-talkie",
        ordem: 25,
        ativo: true
    },
    {
        id: "ferramentas_manuais",
        risco: "Ferramentas manuais",
        efeito: "Cortes, contusões, prensamento e lesões nas mãos.",
        controles: "Uso correto de ferramentas; inspeção antes do uso; ferramentas adequadas à atividade; proteção das mãos; treinamento; evitar posicionamento das mãos em pontos de prensamento.",
        categoria: "mecanico",
        catNome: "Mecânicos & Físicos",
        icone: "fa-solid fa-hammer",
        ordem: 26,
        ativo: true
    },
    {
        id: "iluminacao_inadequada",
        risco: "Iluminação inadequada",
        efeito: "Quedas, colisões, erros operacionais",
        controles: "Iluminação adequada; sinalização; organização da área; comunicação; inspeção das vias e equipamentos; treinamento.",
        categoria: "mecanico",
        catNome: "Mecânicos & Físicos",
        icone: "fa-solid fa-lightbulb",
        ordem: 27,
        ativo: true
    },
    {
        id: "incendio",
        risco: "Incêndio",
        efeito: "Queimaduras, intoxicação",
        controles: "Ventilação; controle de vazamentos; armazenamento adequado; EPI; FISPQ; sinalização e plano de emergência.",
        categoria: "mecanico",
        catNome: "Mecânicos & Físicos",
        icone: "fa-solid fa-fire",
        ordem: 28,
        ativo: true
    },
    {
        id: "insolacao_desidratacao",
        risco: "Insolação / desidratação",
        efeito: "Mal-estar, desmaios",
        controles: "Hidratação; pausas; ventilação; controle de temperatura; acompanhamento das condições ambientais; treinamento.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-sun-plant-wilt",
        ordem: 29,
        ativo: true
    },
    {
        id: "instabilidade_terreno",
        risco: "Instabilidade de terreno",
        efeito: "Tombamento, colisões",
        controles: "Inspeção das vias; controle de velocidade; sinalização; manutenção dos equipamentos; respeito às rotas e regras de circulação.",
        categoria: "veiculos",
        catNome: "Veículos & Trânsito",
        icone: "fa-solid fa-mountain",
        ordem: 30,
        ativo: true
    },
    {
        id: "piso_escorregadio",
        risco: "Piso escorregadio, deformações e desníveis no pisos",
        efeito: "Torções, fraturas, contusões, luxações",
        controles: "Proteção contra quedas; guarda-corpos; acessos seguros; sinalização; inspeção.",
        categoria: "altura",
        catNome: "Altura & Quedas",
        icone: "fa-solid fa-person-falling-burst",
        ordem: 31,
        ativo: true
    },
    {
        id: "postura_inadequada",
        risco: "Postura inadequada",
        efeito: "Dores e lesões musculoesqueléticas",
        controles: "Adequação ergonômica; redução de esforço excessivo; pausas; alternância de atividades; treinamento ergonômico.",
        categoria: "ergonomico",
        catNome: "Ergonômicos & Biológicos",
        icone: "fa-solid fa-child-reaching",
        ordem: 32,
        ativo: true
    },
    {
        id: "prensagem_esmagamento",
        risco: "Prensagem/esmagamento",
        efeito: "Lesões em mãos e membros",
        controles: "Uso de EPI; ferramentas adequadas; proteção de máquinas; treinamento; atenção aos pontos de prensamento e corte.",
        categoria: "mecanico",
        catNome: "Mecânicos & Físicos",
        icone: "fa-solid fa-hand-holding-hand",
        ordem: 33,
        ativo: true
    },
    {
        id: "projecao_particulas",
        risco: "Projeção de partículas",
        efeito: "Lesões nos olhos e pele",
        controles: "Óculos de segurança/protetor facial; vestimenta adequada; proteção contra partículas e respingos; sinalização e treinamento.",
        categoria: "mecanico",
        catNome: "Mecânicos & Físicos",
        icone: "fa-solid fa-shield-virus",
        ordem: 34,
        ativo: true
    },
    {
        id: "queda_altura",
        risco: "Queda de Altura",
        efeito: "Lesões graves, fraturas, fatalidade",
        controles: "Sistema de proteção contra quedas (cinto de segurança, trava quedas, anel de ancoragem); guarda-corpos; isolamento; inspeção de estruturas; treinamento e autorização para trabalho em altura.",
        categoria: "altura",
        catNome: "Altura & Quedas",
        icone: "fa-solid fa-stairs",
        ordem: 35,
        ativo: true
    },
    {
        id: "queda_material_objeto",
        risco: "Queda de material / objeto",
        efeito: "Contusões, cortes, fraturas",
        controles: "Organização da área; eliminação de obstáculos; sinalização; uso de EPI; inspeções periódicas.",
        categoria: "altura",
        catNome: "Altura & Quedas",
        icone: "fa-solid fa-box-tissue",
        ordem: 36,
        ativo: true
    },
    {
        id: "queda_mesmo_nivel",
        risco: "Queda de mesmo nível",
        efeito: "Escoriações, torções, fraturas",
        controles: "Manter pisos e acessos em boas condições; limpeza e organização; sinalização; iluminação adequada; uso de calçado de segurança.",
        categoria: "altura",
        catNome: "Altura & Quedas",
        icone: "fa-solid fa-person-falling",
        ordem: 37,
        ativo: true
    },
    {
        id: "tombamento_maquina",
        risco: "Tombamento de maquina / veículo",
        efeito: "Lesões graves, esmagamento",
        controles: "Inspeção das condições do equipamento e das vias; controle de velocidade; respeito aos limites de carga; uso de cinto de segurança; manutenção preventiva; sinalização; treinamento dos operadores; avaliação das condições do terreno.",
        categoria: "veiculos",
        catNome: "Veículos & Trânsito",
        icone: "fa-solid fa-truck-pickup",
        ordem: 38,
        ativo: true
    },
    {
        id: "trabalho_quente",
        risco: "Trabalho a quente",
        efeito: "Incêndio, queimaduras",
        controles: "Controle de fontes de ignição; armazenamento adequado de inflamáveis; extintores disponíveis e inspecionados; sinalização; treinamento e plano de emergência.",
        categoria: "mecanico",
        catNome: "Mecânicos & Físicos",
        icone: "fa-solid fa-fire-burner",
        ordem: 39,
        ativo: true
    },
    {
        id: "transito_interno",
        risco: "Transito interno",
        efeito: "Atropelamento, colisão",
        controles: "Segregação entre pedestres e veículos; sinalização; controle de velocidade; rotas definidas; comunicação; alarmes de ré e treinamento.",
        categoria: "veiculos",
        catNome: "Veículos & Trânsito",
        icone: "fa-solid fa-traffic-light",
        ordem: 40,
        ativo: true
    },
    {
        id: "vazamento_quimico",
        risco: "Vazamento de produtos químico",
        efeito: "Contaminação do solo e do meio ambiente",
        controles: "Contenção de vazamentos; armazenamento em área impermeabilizada; kits de emergência ambiental; inspeção de recipientes e tubulações; plano de resposta a emergências.",
        categoria: "quimico",
        catNome: "Químicos & Ambientais",
        icone: "fa-solid fa-faucet-drip",
        ordem: 41,
        ativo: true
    },
    {
        id: "rompimento_rede_eletrica",
        risco: "Rompimento da rede elétrica",
        efeito: "Choque elétrico, queimaduras, fatalidade, danos materiais",
        controles: "Inspeção da rede elétrica; manutenção preventiva; desenergização e bloqueio; sinalização; isolamento da área; distância segura; profissionais autorizados.",
        categoria: "eletrico",
        catNome: "Elétricos",
        icone: "fa-solid fa-plug-circle-bolt",
        ordem: 42,
        ativo: true
    },
    {
        id: "esforco_fisico",
        risco: "Esforço Fisíco",
        efeito: "Lesões musculares",
        controles: "Adequação ergonômica; técnicas corretas de levantamento e transporte; auxílio mecânico para cargas; pausas; treinamento.",
        categoria: "ergonomico",
        catNome: "Ergonômicos & Biológicos",
        icone: "fa-solid fa-person-running",
        ordem: 43,
        ativo: true
    }
];

let RISK_CATALOG = [...DEFAULT_RISK_CATALOG];

function startAprApp() {
    //FIREBASE
    const fbAuth = firebase.auth();
    const db = firebase.firestore();

    //CONSTANTES DE SESSÃO
    const SESSION_DURATION_MS = 2 * 60 * 60 * 1000; // 2 horas
    const SESSION_CHECK_INTERVAL_MS = 60 * 1000; // 60 segundos (heartbeat)
    const LOCAL_SESSION_KEY = 'vetorial_apr_session_token';
    let sessionCheckTimer = null;
    let sessionCountdownTimer = null;

    //ESTADO DA APLICAÇÃO
    let currentUser = {
        uid: null,
        role: null,
        name: '',
        email: ''
    };

    let aprState = {
        activeId: null,
        aprs: []
    };

    let catalogState = {
        passos: [...DEFAULT_PASSOS_CATALOG],
        riscos: [...DEFAULT_RISK_CATALOG],
        areas: [...DEFAULT_AREAS_CATALOG],
        epis: [...DEFAULT_EPIS_CATALOG],
        pt: [...DEFAULT_PT_CATALOG],
        layout: {
            secaoAreas: true,
            secaoPT: true,
            secaoEPIs: true,
            secaoRecusa: true,
            secaoMatriz: true,
            secaoEquipe: true
        },
        auditoria: []
    };

    let editingUserId = null; // UID do usuário sendo editado no modal
    let editingCatalogItem = { type: null, id: null };

    // ELEMENTOS DO DOM
    const selectApr = document.getElementById('select-apr');
    const btnNewApr = document.getElementById('btn-new-apr');
    const btnDeleteApr = document.getElementById('btn-delete-apr');
    const btnSave = document.getElementById('btn-save');
    const btnPrint = document.getElementById('btn-print');
    const btnQrModal = document.getElementById('btn-qr-modal');
    const navTabs = document.querySelectorAll('.nav-tab');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const toastBanner = document.getElementById('toast-banner');
    const toastMsg = document.getElementById('toast-msg');
    const safetyAlertBanner = document.getElementById('safety-alert-banner');

    // Login Elements
    const loginScreen = document.getElementById('login-screen');
    const formLogin = document.getElementById('form-login');
    const loginEmail = document.getElementById('login-email');
    const loginPassword = document.getElementById('login-password');
    const loginError = document.getElementById('login-error');
    const loginErrorText = document.getElementById('login-error-text');
    const loginLoading = document.getElementById('login-loading');
    const btnLoginSubmit = document.getElementById('btn-login-submit');

    // Header User Status Elements
    const headerUserStatus = document.getElementById('header-user-status');
    const headerUserBadge = document.getElementById('header-user-badge');
    const headerUserName = document.getElementById('header-user-name');
    const btnLogout = document.getElementById('btn-logout');
    const sessionTimerEl = document.getElementById('session-timer');
    const sessionTimerText = document.getElementById('session-timer-text');
    const tabBtnAdmin = document.getElementById('tab-btn-admin');
    const tabBtnUsuarios = document.getElementById('tab-btn-usuarios');
    const tabBtnCatalogo = document.getElementById('tab-btn-catalogo');
    const badgeAdminAprsCount = document.getElementById('badge-admin-aprs-count');

    // User Management Elements
    const modalUser = document.getElementById('modal-user');
    const modalUserTitle = document.getElementById('modal-user-title');
    const btnOpenNewUser = document.getElementById('btn-open-new-user');
    const btnCloseUserModal = document.getElementById('btn-close-user-modal');
    const btnCancelUserModal = document.getElementById('btn-cancel-user-modal');
    const btnSaveUser = document.getElementById('btn-save-user');
    const userNome = document.getElementById('user-nome');
    const userEmail = document.getElementById('user-email');
    const userPassword = document.getElementById('user-password');
    const userPasswordGroup = document.getElementById('user-password-group');
    const userRole = document.getElementById('user-role');
    const userModalError = document.getElementById('user-modal-error');
    const userModalErrorText = document.getElementById('user-modal-error-text');
    const userModalLoading = document.getElementById('user-modal-loading');
    const usersListTable = document.getElementById('users-list-table');
    const usersCountLabel = document.getElementById('users-count-label');

    // Admin Dashboard Elements
    const kpiTotalAprs = document.getElementById('kpi-total-aprs');
    const kpiTodayAprs = document.getElementById('kpi-today-aprs');
    const kpiRecusaAprs = document.getElementById('kpi-recusa-aprs');
    const kpiAreasCount = document.getElementById('kpi-areas-count');
    const adminFilterSearch = document.getElementById('admin-filter-search');
    const adminFilterArea = document.getElementById('admin-filter-area');
    const adminFilterRecusa = document.getElementById('admin-filter-recusa');
    const adminFilterData = document.getElementById('admin-filter-data');
    const adminFilteredCount = document.getElementById('admin-filtered-count');
    const adminAprsList = document.getElementById('admin-aprs-list');
    const btnAdminExportAll = document.getElementById('btn-admin-export-all');
    const btnAdminNewApr = document.getElementById('btn-admin-new-apr');

    // Matriz de Riscos Elements
    const btnAddStep = document.getElementById('btn-add-step');
    const btnClearSteps = document.getElementById('btn-clear-steps');
    const stepsListContainer = document.getElementById('steps-list');
    const badgePassosCount = document.getElementById('badge-passos-count');

    // Equipe Elements
    const btnAddMember = document.getElementById('btn-add-member');
    const membersListContainer = document.getElementById('members-list');

    // Assinaturas Canvas
    const canvasLider = document.getElementById('sig-lider-pad');
    const ctxLider = canvasLider ? canvasLider.getContext('2d', { willReadFrequently: true }) : null;
    const btnClearSigLider = document.getElementById('btn-clear-sig-lider');

    const canvasDono = document.getElementById('sig-dono-pad');
    const ctxDono = canvasDono ? canvasDono.getContext('2d', { willReadFrequently: true }) : null;
    const btnClearSigDono = document.getElementById('btn-clear-sig-dono');

    const canvasMember = document.getElementById('sig-member-pad');
    const ctxMember = canvasMember ? canvasMember.getContext('2d', { willReadFrequently: true }) : null;
    const btnClearSigMember = document.getElementById('btn-clear-sig-member');

    // Modals
    const modalQr = document.getElementById('modal-qr');
    const btnCloseQr = document.getElementById('btn-close-qr');
    const btnCloseQr2 = document.getElementById('btn-close-qr-2');
    const btnCopyUrl = document.getElementById('btn-copy-url');
    const btnPrintQr = document.getElementById('btn-print-qr');
    const qrContainer = document.getElementById('qrcode-container');
    const qrCurrentUrlInput = document.getElementById('qr-current-url');

    const modalNewApr = document.getElementById('modal-new-apr');
    const btnCloseNewApr = document.getElementById('btn-close-new-apr');
    const btnCancelNewApr = document.getElementById('btn-cancel-new-apr');
    const btnConfirmNewApr = document.getElementById('btn-confirm-new-apr');

    // Risk Catalog Elements (Matriz peri.xlsx)
    const riskCardsGrid = document.getElementById('risk-cards-grid');
    const riskSearchInput = document.getElementById('risk-search-input');
    const btnClearRiskSearch = document.getElementById('btn-clear-risk-search');
    const riskCategoryPills = document.querySelectorAll('.cat-pill');
    const riskSelectedCounter = document.getElementById('risk-selected-counter');
    const selectedRiskChips = document.getElementById('selected-risk-chips');
    const btnClearSelectedRisks = document.getElementById('btn-clear-selected-risks');
    let currentStepSelectedRiskIds = [];
    let currentRiskCategory = 'todos';
    let currentRiskSearchText = '';

    // Step Library Elements (Tab 4 & Modal)
    const btnOpenStepLibrary = document.getElementById('btn-open-step-library');
    const modalStepLibrary = document.getElementById('modal-step-library');
    const btnCloseStepLib = document.getElementById('btn-close-step-lib');
    const btnCancelStepLib = document.getElementById('btn-cancel-step-lib');
    const stepLibSearch = document.getElementById('step-lib-search');
    const stepLibList = document.getElementById('step-lib-list');

    // Catalog Module Elements (Tab Catálogo)
    const btnSeedCatalog = document.getElementById('btn-seed-catalog');
    const catalogoTabBtns = document.querySelectorAll('.catalogo-tab-btn');
    const catalogoPanes = document.querySelectorAll('.catalogo-pane');

    const modalCatalogoItem = document.getElementById('modal-catalogo-item');
    const modalCatTitle = document.getElementById('modal-cat-title');
    const btnCloseCatModal = document.getElementById('btn-close-cat-modal');
    const btnCancelCatModal = document.getElementById('btn-cancel-cat-modal');
    const btnSaveCatItem = document.getElementById('btn-save-cat-item');
    const modalCatType = document.getElementById('modal-cat-type');
    const modalCatId = document.getElementById('modal-cat-id');
    const modalCatNome = document.getElementById('modal-cat-nome');
    const modalCatRecursos = document.getElementById('modal-cat-recursos');
    const modalCatCategoria = document.getElementById('modal-cat-categoria');
    const modalCatIcone = document.getElementById('modal-cat-icone');
    const modalCatIconePreview = document.getElementById('modal-cat-icone-preview');
    const modalCatTipoEpi = document.getElementById('modal-cat-tipo-epi');
    const modalCatEfeito = document.getElementById('modal-cat-efeito');
    const modalCatControles = document.getElementById('modal-cat-controles');
    const modalCatAtivo = document.getElementById('modal-cat-ativo');
    const catModalError = document.getElementById('cat-modal-error');
    const catModalErrorText = document.getElementById('cat-modal-error-text');

    const groupCatNome = document.getElementById('group-cat-nome');
    const groupCatRecursos = document.getElementById('group-cat-recursos');
    const groupCatCategoria = document.getElementById('group-cat-categoria');
    const groupCatIcone = document.getElementById('group-cat-icone');
    const groupCatTipoEpi = document.getElementById('group-cat-tipo-epi');
    const groupCatEfeito = document.getElementById('group-cat-efeito');
    const groupCatControles = document.getElementById('group-cat-controles');
    const lblCatNome = document.getElementById('lbl-cat-nome');

    const btnCatNewPasso = document.getElementById('btn-cat-new-passo');
    const btnCatNewRisco = document.getElementById('btn-cat-new-risco');
    const btnCatNewArea = document.getElementById('btn-cat-new-area');
    const btnCatNewEpi = document.getElementById('btn-cat-new-epi');
    const btnCatNewPt = document.getElementById('btn-cat-new-pt');

    const catSearchPassos = document.getElementById('cat-search-passos');
    const catSearchRiscos = document.getElementById('cat-search-riscos');
    const catFilterCatRiscos = document.getElementById('cat-filter-cat-riscos');
    const catSearchAreas = document.getElementById('cat-search-areas');
    const catSearchEpis = document.getElementById('cat-search-epis');
    const catFilterTipoEpis = document.getElementById('cat-filter-tipo-epis');
    const catSearchPt = document.getElementById('cat-search-pt');
    const catSearchAuditoria = document.getElementById('cat-search-auditoria');
    const btnRefreshAuditoria = document.getElementById('btn-refresh-auditoria');

    // --- INICIALIZAÇÃO ---
    setupNavigation();
    setupSignaturePads();
    setupEventListeners();
    setupCatalogModule();
    initRiskCatalog();
    initAuth(); // Firebase Auth listener — carrega dados quando autenticado

    // --- GERENCIAMENTO DE ESTADO / FIRESTORE ---
    async function loadAprsFromFirestore() {
        try {
            let query = db.collection('aprs');

            // Executante vê apenas suas próprias APRs
            if (currentUser.role === 'executante') {
                query = query.where('criadoPor', '==', currentUser.uid);
            }

            const snapshot = await query.get();
            aprState.aprs = [];
            snapshot.forEach(doc => {
                aprState.aprs.push({ ...doc.data(), _docId: doc.id });
            });

            // Ordenação local segura por data e hora descrescente
            aprState.aprs.sort((a, b) => {
                const dateA = a.data || '';
                const dateB = b.data || '';
                if (dateA !== dateB) return dateB.localeCompare(dateA);
                const timeA = a.hora || '';
                const timeB = b.hora || '';
                return timeB.localeCompare(timeA);
            });

            if (aprState.aprs.length > 0 && !aprState.activeId) {
                aprState.activeId = aprState.aprs[0].id;
            }

            renderAprSelect();
            loadActiveAprData();
        } catch (error) {
            console.error('Erro ao carregar APRs do Firestore:', error);
            showToastMessage('Erro ao carregar APRs da nuvem.', 'danger');
        }
    }

    async function saveAprToFirestore(apr) {
        if (!apr) return;
        try {
            const aprData = {
                ...apr,
                atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
            };

            // Se for nova APR, adiciona criadoPor e criadoEm
            if (!aprData.criadoPor) {
                aprData.criadoPor = currentUser.uid;
                aprData.criadoPorNome = currentUser.name || currentUser.email;
                aprData.criadoEm = firebase.firestore.FieldValue.serverTimestamp();
            }

            // Remove campo interno _docId antes de salvar
            const docId = apr.id;
            delete aprData._docId;

            await db.collection('aprs').doc(docId).set(aprData, { merge: true });
        } catch (error) {
            console.error('Erro ao salvar APR no Firestore:', error);
            showToastMessage('Erro ao salvar na nuvem: ' + error.message, 'danger');
        }
    }

    async function deleteAprFromFirestore(aprId) {
        if (currentUser.role !== 'admin') {
            showToastMessage('Apenas administradores podem excluir APRs.', 'danger');
            return false;
        }

        try {
            await db.collection('aprs').doc(aprId).delete();
            return true;
        } catch (error) {
            console.error('Erro ao excluir APR do Firestore:', error);
            showToastMessage('Erro ao excluir: ' + error.message, 'danger');
            return false;
        }
    }

    function createNewAprState(initialData = {}) {
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        const timeStr = now.toTimeString().split(' ')[0].substring(0, 5);

        const newId = 'apr_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);

        return {
            id: newId,
            _isNewDraft: true,
            finalizada: false,
            status: 'rascunho',
            data: initialData.data || dateStr,
            hora: initialData.hora || timeStr,
            empresa: 'Vetria Mineração',
            area: initialData.area || '',
            atividade: initialData.atividade || '',
            ist: '',
            // Análise Pessoal
            checkBem: 'Sim',
            checkFerramentas: 'Sim',
            checkConheco: 'Sim',
            checkSabemLocal: 'Sim',
            checkHabilitado: 'Sim',
            checkRotaFuga: 'Sim',
            emergenciaAcionar: 'BRIGADA DE EMERGÊNCIA',
            emergenciaRamal: 'CANAL 1 DO RÁDIO',
            // Áreas Restritas / Classificadas
            areasRestritas: [],
            areaRestritaOutros: '',
            naturezaAtividade: '',
            // PT requeridas
            ptReq: [],
            ptOutrosDesc: '',

            // EPIs & EPCs
            episSel: [
                'Botina de segurança',
                'Capacete com jugular',
                'Óculos de proteção / incolor / escuro',
                'Protetor Auditivo',
                'Luva de Vaqueta'
            ],
            epcsSel: [],
            episOutrosDesc: '',
            // Direito de Recusa
            direitoRecusaAplicavel: 'Não',
            recusaMotivo: '',
            recusaSolucionado: 'Não',
            recusaSupervisor: '',
            // Matriz de Passos, Riscos e Controles
            steps: [],
            // Equipe
            members: [],
            // Responsáveis & Assinaturas (Sempre iniciam em branco por segurança)
            liderNome: '',
            liderSigData: null,
            donoAreaNome: '',
            donoAreaSigData: null,
            // Metadados de criação
            criadoPor: currentUser.uid || null,
            criadoPorNome: currentUser.name || null
        };
    }

    function getActiveApr() {
        if (!aprState.activeId) return null;
        return aprState.aprs.find(a => a.id === aprState.activeId) || null;
    }

    function renderAprSelect() {
        if (!selectApr) return;
        selectApr.innerHTML = '';

        if (!aprState.aprs || aprState.aprs.length === 0) {
            const opt = document.createElement('option');
            opt.value = '';
            opt.textContent = 'Nenhuma APR cadastrada';
            selectApr.appendChild(opt);
            return;
        }

        aprState.aprs.forEach(apr => {
            const opt = document.createElement('option');
            opt.value = apr.id;
            const dataFmt = apr.data ? formatDateBR(apr.data) : 'Sem data';
            const ativ = apr.atividade ? (apr.atividade.length > 30 ? apr.atividade.substring(0, 30) + '...' : apr.atividade) : 'Sem título';
            opt.textContent = `[${dataFmt}] ${ativ}`;
            if (apr.id === aprState.activeId) {
                opt.selected = true;
            }
            selectApr.appendChild(opt);
        });
    }

    function loadActiveAprData() {
        const apr = getActiveApr();
        if (!apr) return;

        // Tab 1: Identificação & Análise Pessoal
        setInputValue('apr-data', apr.data);
        setInputValue('apr-hora', apr.hora);
        setInputValue('apr-empresa', apr.empresa || 'Vetria Mineração');
        setInputValue('apr-area', apr.area);
        setInputValue('apr-atividade', apr.atividade);
        setInputValue('apr-ist', apr.ist);

        setRadioValue('check_bem', apr.checkBem || 'Sim');
        setRadioValue('check_ferramentas', apr.checkFerramentas || 'Sim');
        setRadioValue('check_conheco', apr.checkConheco || 'Sim');
        setRadioValue('check_sabem_local', apr.checkSabemLocal || 'Sim');
        setRadioValue('check_habilitado', apr.checkHabilitado || 'Sim');
        setRadioValue('check_rota_fuga', apr.checkRotaFuga || 'Sim');

        setInputValue('apr-emergencia-acionar', apr.emergenciaAcionar || 'BRIGADA DE EMERGÊNCIA');
        setInputValue('apr-emergencia-ramal', apr.emergenciaRamal || 'CANAL 1 DO RÁDIO');

        // Áreas Classificadas / Restritas
        document.querySelectorAll('input[name="area_restrita"]').forEach(chk => {
            chk.checked = Array.isArray(apr.areasRestritas) && apr.areasRestritas.includes(chk.value);
        });
        setInputValue('area-restrita-outros', apr.areaRestritaOutros);
        toggleAreaOutros();

        setRadioValue('natureza_atividade', apr.naturezaAtividade || 'Há na Matriz de Avaliação de Riscos');

        // Tab 2: PT
        document.querySelectorAll('input[name="pt_req"]').forEach(chk => {
            chk.checked = Array.isArray(apr.ptReq) && apr.ptReq.includes(chk.value);
        });
        setInputValue('pt-outros-desc', apr.ptOutrosDesc);

        // Tab 3: EPIs & EPCs
        document.querySelectorAll('input[name="epis_sel"]').forEach(chk => {
            chk.checked = Array.isArray(apr.episSel) && apr.episSel.includes(chk.value);
        });
        document.querySelectorAll('input[name="epcs_sel"]').forEach(chk => {
            chk.checked = (Array.isArray(apr.epcsSel) && apr.epcsSel.includes(chk.value)) ||
                          (Array.isArray(apr.episSel) && apr.episSel.includes(chk.value));
        });
        setInputValue('epis-outros-desc', apr.episOutrosDesc);

        // Direito de Recusa
        setRadioValue('direito_recusa_aplicavel', apr.direitoRecusaAplicavel || 'Não');
        setInputValue('recusa-motivo', apr.recusaMotivo);
        setRadioValue('recusa_solucionado', apr.recusaSolucionado || 'Não');
        setInputValue('recusa-supervisor', apr.recusaSupervisor);
        toggleRecusaDetails();

        // Tab 5: Responsáveis
        setInputValue('lider-nome', apr.liderNome || '');
        setInputValue('dono-area-nome', apr.donoAreaNome || '');

        // Assinaturas no Canvas (Limpas antes de carregar dados para evitar contaminação)
        clearCanvas(canvasLider, ctxLider);
        if (apr.liderSigData) {
            loadCanvasImage(canvasLider, ctxLider, apr.liderSigData);
        }

        clearCanvas(canvasDono, ctxDono);
        if (apr.donoAreaSigData) {
            loadCanvasImage(canvasDono, ctxDono, apr.donoAreaSigData);
        }

        clearCanvas(canvasMember, ctxMember);

        // Renderizar Tabelas
        renderStepsList();
        renderMembersList();
        checkSafetyPersonalStatus();

        // Bloqueio / Modo Consulta para executante em APRs salvas
        const isLocked = currentUser.role === 'executante' && (apr.finalizada === true || apr.status === 'concluida') && !apr._isNewDraft;
        applyAprFormLock(isLocked);
    }

    function applyAprFormLock(isLocked) {
        const formPanes = document.querySelectorAll('#tab-identificacao, #tab-regras, #tab-epis, #tab-matriz, #tab-equipe');
        formPanes.forEach(pane => {
            pane.querySelectorAll('input, select, textarea').forEach(el => {
                el.disabled = isLocked;
            });
            pane.querySelectorAll('button:not(.btn-next-tab):not(.btn-prev-tab):not(#btn-finish-apr)').forEach(btn => {
                btn.disabled = isLocked;
                if (isLocked) {
                    btn.style.opacity = '0.5';
                    btn.style.pointerEvents = 'none';
                } else {
                    btn.style.opacity = '';
                    btn.style.pointerEvents = '';
                }
            });
        });

        // Bloqueia desenho no canvas quando travada
        if (canvasLider) canvasLider.style.pointerEvents = isLocked ? 'none' : 'auto';
        if (canvasDono) canvasDono.style.pointerEvents = isLocked ? 'none' : 'auto';
        if (canvasMember) canvasMember.style.pointerEvents = isLocked ? 'none' : 'auto';

        // Botão Salvar
        if (btnSave) {
            if (isLocked) {
                btnSave.disabled = true;
                btnSave.innerHTML = '<i class="fa-solid fa-lock"></i> <span>APR Salva (Bloqueada)</span>';
                btnSave.className = 'btn btn-secondary btn-sm';
            } else {
                btnSave.disabled = false;
                btnSave.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> <span>Salvar APR</span>';
                btnSave.className = 'btn btn-primary btn-sm';
            }
        }

        // Banner informativo no topo
        let banner = document.getElementById('apr-locked-banner');
        if (!banner) {
            banner = document.createElement('div');
            banner.id = 'apr-locked-banner';
            banner.className = 'apr-locked-banner hidden';
            banner.innerHTML = `
                <div class="apr-locked-content">
                    <i class="fa-solid fa-shield-halved"></i>
                    <div>
                        <strong>APR Salva & Registrada (Modo Consulta / Somente Leitura)</strong>
                        <p>Esta APR já foi salva e assinada. O documento está protegido contra edições e liberado para consulta e impressão oficial. Para registrar uma nova atividade, clique em <strong>"+ Nova APR"</strong>.</p>
                    </div>
                </div>
            `;
            const mainContent = document.querySelector('.main-content');
            if (mainContent) {
                mainContent.insertBefore(banner, mainContent.firstChild);
            }
        }

        if (banner) {
            if (isLocked) {
                banner.classList.remove('hidden');
            } else {
                banner.classList.add('hidden');
            }
        }
    }

    function saveCurrentFormToState() {
        const apr = getActiveApr();
        if (!apr) return;

        // Se a APR já estiver travada (somente leitura), não sobrescreve com dados desabilitados
        if (currentUser.role === 'executante' && (apr.finalizada === true || apr.status === 'concluida') && !apr._isNewDraft) {
            return;
        }

        // Tab 1
        apr.data = getInputValue('apr-data');
        apr.hora = getInputValue('apr-hora');
        apr.empresa = getInputValue('apr-empresa');
        apr.area = getInputValue('apr-area');
        apr.atividade = getInputValue('apr-atividade');
        apr.ist = getInputValue('apr-ist');

        apr.checkBem = getRadioValue('check_bem');
        apr.checkFerramentas = getRadioValue('check_ferramentas');
        apr.checkConheco = getRadioValue('check_conheco');
        apr.checkSabemLocal = getRadioValue('check_sabem_local');
        apr.checkHabilitado = getRadioValue('check_habilitado');
        apr.checkRotaFuga = getRadioValue('check_rota_fuga');
        apr.emergenciaAcionar = getInputValue('apr-emergencia-acionar');
        apr.emergenciaRamal = getInputValue('apr-emergencia-ramal');

        const areasArr = [];
        document.querySelectorAll('input[name="area_restrita"]:checked').forEach(chk => areasArr.push(chk.value));
        apr.areasRestritas = areasArr;
        apr.areaRestritaOutros = getInputValue('area-restrita-outros');
        apr.naturezaAtividade = getRadioValue('natureza_atividade');

        // Tab 2
        const ptArr = [];
        document.querySelectorAll('input[name="pt_req"]:checked').forEach(chk => ptArr.push(chk.value));
        apr.ptReq = ptArr;
        apr.ptOutrosDesc = getInputValue('pt-outros-desc');

        // Tab 3
        const episArr = [];
        document.querySelectorAll('input[name="epis_sel"]:checked').forEach(chk => episArr.push(chk.value));
        apr.episSel = episArr;

        const epcsArr = [];
        document.querySelectorAll('input[name="epcs_sel"]:checked').forEach(chk => epcsArr.push(chk.value));
        apr.epcsSel = epcsArr;

        apr.episOutrosDesc = getInputValue('epis-outros-desc');

        apr.direitoRecusaAplicavel = getRadioValue('direito_recusa_aplicavel');
        apr.recusaMotivo = getInputValue('recusa-motivo');
        apr.recusaSolucionado = getRadioValue('recusa_solucionado');
        apr.recusaSupervisor = getInputValue('recusa-supervisor');

        // Tab 5
        apr.liderNome = getInputValue('lider-nome');
        apr.donoAreaNome = getInputValue('dono-area-nome');

        if (canvasLider) {
            if (!isCanvasEmpty(canvasLider)) {
                apr.liderSigData = canvasLider.toDataURL('image/png');
            }
        }
        if (canvasDono) {
            if (!isCanvasEmpty(canvasDono)) {
                apr.donoAreaSigData = canvasDono.toDataURL('image/png');
            }
        }
    }

    async function saveStateToStorage(showToast = true, finalize = false) {
        const apr = getActiveApr();
        if (apr && finalize) {
            apr.finalizada = true;
            apr.status = 'concluida';
            delete apr._isNewDraft;
        }
        saveCurrentFormToState();
        if (apr) {
            await saveAprToFirestore(apr);
        }
        renderAprSelect();
        loadActiveAprData();
        if (showToast) {
            showToastMessage(finalize ? 'APR concluída e salva com sucesso!' : 'APR salva com sucesso!');
        }
    }

    // --- SETUP DE EVENTOS GERAIS ---
    function setupNavigation() {
        navTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetTabId = tab.getAttribute('data-tab');
                switchTab(targetTabId);
            });
        });

        document.querySelectorAll('.btn-next-tab').forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-target');
                if (target) switchTab(target);
            });
        });

        document.querySelectorAll('.btn-prev-tab').forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-target');
                if (target) switchTab(target);
            });
        });
    }

    function switchTab(tabId) {
        navTabs.forEach(t => {
            if (t.getAttribute('data-tab') === tabId) {
                t.classList.add('active');
            } else {
                t.classList.remove('active');
            }
        });

        tabPanes.forEach(p => {
            if (p.id === tabId) {
                p.classList.add('active');
            } else {
                p.classList.remove('active');
            }
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (tabId === 'tab-visualizar') {
            updateOfficialDocView();
        } else if (tabId === 'tab-admin') {
            renderAdminDashboard();
        } else if (tabId === 'tab-usuarios') {
            loadAndRenderUsers();
        } else if (tabId === 'tab-catalogo') {
            renderCatalogDashboard();
        }
    }

    function setupEventListeners() {
        // Auto-save nos inputs
        const formInputs = document.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            if (input.closest('#tab-catalogo') || input.closest('#modal-catalogo-item') || input.closest('#modal-user')) return;
            input.addEventListener('change', () => {
                saveCurrentFormToState();
                checkSafetyPersonalStatus();
            });
        });

        // Toggle do campo 'Outros' nas áreas restritas
        document.querySelectorAll('input[name="area_restrita"]').forEach(chk => {
            chk.addEventListener('change', toggleAreaOutros);
        });

        // Toggle do Direito de Recusa
        document.querySelectorAll('input[name="direito_recusa_aplicavel"]').forEach(r => {
            r.addEventListener('change', toggleRecusaDetails);
        });

        // Mudança de APR Ativa
        if (selectApr) {
            selectApr.addEventListener('change', (e) => {
                saveCurrentFormToState();
                aprState.activeId = e.target.value;
                loadActiveAprData();
                showToastMessage('APR carregada.');
            });
        }

        // Botão Nova APR
        if (btnNewApr) {
            btnNewApr.addEventListener('click', openNewAprModal);
        }
        if (btnAdminNewApr) {
            btnAdminNewApr.addEventListener('click', openNewAprModal);
        }

        if (btnCloseNewApr) btnCloseNewApr.addEventListener('click', closeNewAprModal);
        if (btnCancelNewApr) btnCancelNewApr.addEventListener('click', closeNewAprModal);
        if (btnConfirmNewApr) btnConfirmNewApr.addEventListener('click', handleConfirmNewApr);

        // Botão Excluir APR
        if (btnDeleteApr) {
            btnDeleteApr.addEventListener('click', async () => {
                if (currentUser.role !== 'admin') {
                    showToastMessage('Apenas administradores podem excluir APRs.', 'danger');
                    return;
                }
                const apr = getActiveApr();
                if (!apr) return;
                if (confirm(`Tem certeza que deseja excluir a APR "${apr.atividade || 'Sem título'}"?`)) {
                    await deleteAprFromFirestore(apr.id);
                    aprState.aprs = aprState.aprs.filter(a => a.id !== apr.id);
                    aprState.activeId = aprState.aprs.length > 0 ? aprState.aprs[0].id : null;
                    renderAprSelect();
                    loadActiveAprData();
                    showToastMessage('APR excluída com sucesso.');
                }
            });
        }

        // Botão Salvar
        if (btnSave) {
            btnSave.addEventListener('click', async () => {
                const apr = getActiveApr();
                if (!apr) return;

                if (apr.finalizada && !apr._isNewDraft && currentUser.role === 'executante') {
                    showToastMessage('Esta APR já está concluída e bloqueada para edições.', 'warning');
                    return;
                }

                saveCurrentFormToState();

                // Verifica se já possui as assinaturas mínimas (Líder e Dono da Área)
                const hasSignatures = Boolean(apr.liderSigData) && Boolean(apr.donoAreaSigData);

                if (currentUser.role === 'executante') {
                    if (!hasSignatures) {
                        // Salva como rascunho sem bloquear, permitindo continuar preenchendo e assinando
                        await saveStateToStorage(true, false);
                        showToastMessage('Rascunho da APR salvo! Prossiga até a aba de Equipe & Assinaturas para assinar e concluir.');
                        return;
                    }

                    // Se tem as assinaturas, confirma a finalização
                    if (confirm('Deseja salvar e finalizar esta APR? Após a finalização, ela ficará protegida contra edições.')) {
                        await saveStateToStorage(true, true);
                        switchTab('tab-visualizar');
                    }
                } else {
                    // Para gestor / admin, salva normal
                    await saveStateToStorage(true, false);
                }
            });
        }

        // Botão Imprimir / PDF
        if (btnPrint) {
            btnPrint.addEventListener('click', () => {
                switchTab('tab-visualizar');
                setTimeout(() => window.print(), 300);
            });
        }

        const btnDownloadPdf = document.getElementById('btn-download-pdf');
        if (btnDownloadPdf) {
            btnDownloadPdf.addEventListener('click', generatePdfDownload);
        }

        const btnFinishApr = document.getElementById('btn-finish-apr');
        if (btnFinishApr) {
            btnFinishApr.addEventListener('click', async () => {
                const apr = getActiveApr();
                if (!apr) return;

                if (apr.finalizada && !apr._isNewDraft && currentUser.role === 'executante') {
                    switchTab('tab-visualizar');
                    return;
                }

                saveCurrentFormToState();

                // Alerta se as assinaturas estiverem incompletas
                const hasLider = Boolean(apr.liderSigData) || (canvasLider && !isCanvasEmpty(canvasLider));
                const hasDono = Boolean(apr.donoAreaSigData) || (canvasDono && !isCanvasEmpty(canvasDono));

                if (!hasLider || !hasDono) {
                    if (!confirm('Atenção: A assinatura do Representante da Equipe ou do Dono da Área ainda não foi preenchida. Deseja realmente concluir e bloquear a APR agora?')) {
                        return;
                    }
                }

                await saveStateToStorage(true, true);
                switchTab('tab-visualizar');
            });
        }

        // QR Code Modal
        if (btnQrModal) btnQrModal.addEventListener('click', openQrModal);
        if (btnCloseQr) btnCloseQr.addEventListener('click', closeQrModal);
        if (btnCloseQr2) btnCloseQr2.addEventListener('click', closeQrModal);
        if (btnCopyUrl) btnCopyUrl.addEventListener('click', copyQrUrl);
        if (btnPrintQr) btnPrintQr.addEventListener('click', printQrSheet);

        // Admin Dashboard Filters
        if (adminFilterSearch) adminFilterSearch.addEventListener('input', renderAdminDashboardList);
        if (adminFilterArea) adminFilterArea.addEventListener('change', renderAdminDashboardList);
        if (adminFilterRecusa) adminFilterRecusa.addEventListener('change', renderAdminDashboardList);
        if (adminFilterData) adminFilterData.addEventListener('change', renderAdminDashboardList);
        if (btnAdminExportAll) btnAdminExportAll.addEventListener('click', exportAllAprsJson);

        // User Management Modals
        if (btnOpenNewUser) btnOpenNewUser.addEventListener('click', () => openUserModal('new'));
        if (btnCloseUserModal) btnCloseUserModal.addEventListener('click', closeUserModal);
        if (btnCancelUserModal) btnCancelUserModal.addEventListener('click', closeUserModal);
        if (btnSaveUser) btnSaveUser.addEventListener('click', handleSaveUser);
    }

    function toggleAreaOutros() {
        const chkOutros = document.querySelector('input[name="area_restrita"][value="Outros"]');
        const inputOutros = document.getElementById('area-restrita-outros');
        if (chkOutros && inputOutros) {
            if (chkOutros.checked) {
                inputOutros.classList.remove('hidden');
            } else {
                inputOutros.classList.add('hidden');
                inputOutros.value = '';
            }
        }
    }

    function toggleRecusaDetails() {
        const aplicavelSim = document.querySelector('input[name="direito_recusa_aplicavel"][value="Sim"]');
        const recusaBox = document.getElementById('recusa-details-box');
        if (aplicavelSim && recusaBox) {
            if (aplicavelSim.checked) {
                recusaBox.classList.remove('hidden');
            } else {
                recusaBox.classList.add('hidden');
            }
        }
    }

    function checkSafetyPersonalStatus() {
        const radios = ['check_bem', 'check_ferramentas', 'check_conheco', 'check_sabem_local', 'check_habilitado', 'check_rota_fuga'];
        let hasNo = false;
        radios.forEach(name => {
            const val = getRadioValue(name);
            if (val === 'Não') hasNo = true;
        });

        if (safetyAlertBanner) {
            if (hasNo) {
                safetyAlertBanner.classList.remove('hidden');
            } else {
                safetyAlertBanner.classList.add('hidden');
            }
        }
    }

    // --- MODAL NOVA APR ---
    function openNewAprModal() {
        if (modalNewApr) {
            const now = new Date();
            setInputValue('modal-apr-data', now.toISOString().split('T')[0]);
            setInputValue('modal-apr-hora', now.toTimeString().split(' ')[0].substring(0, 5));
            setInputValue('modal-apr-atividade', '');
            setInputValue('modal-apr-area', '');
            modalNewApr.classList.remove('hidden');
            setTimeout(() => {
                const ativ = document.getElementById('modal-apr-atividade');
                if (ativ) ativ.focus();
            }, 100);
        }
    }

    function closeNewAprModal() {
        if (modalNewApr) modalNewApr.classList.add('hidden');
    }

    async function handleConfirmNewApr() {
        const ativ = getInputValue('modal-apr-atividade');
        const area = getInputValue('modal-apr-area');
        const data = getInputValue('modal-apr-data');
        const hora = getInputValue('modal-apr-hora');

        if (!ativ || !area) {
            alert('Por favor, informe a Atividade e a Área da nova APR.');
            return;
        }

        // Limpa explicitamente os canvas de assinatura antes de iniciar novo rascunho
        clearCanvas(canvasLider, ctxLider);
        clearCanvas(canvasDono, ctxDono);
        clearCanvas(canvasMember, ctxMember);

        const newApr = createNewAprState({
            atividade: ativ,
            area: area,
            data: data,
            hora: hora
        });

        aprState.aprs.unshift(newApr);
        aprState.activeId = newApr.id;

        closeNewAprModal();
        renderAprSelect();
        loadActiveAprData();
        switchTab('tab-identificacao');
        showToastMessage('Nova APR iniciada! Preencha as etapas e clique em "Salvar APR" ao finalizar.');
    }

    // --- SELETOR DE RISCOS DA MATRIZ PERI.XLSX ---
    function initRiskCatalog() {
        renderRiskCatalog();

        // Filtro por busca
        if (riskSearchInput) {
            riskSearchInput.addEventListener('input', (e) => {
                currentRiskSearchText = e.target.value.trim().toLowerCase();
                if (btnClearRiskSearch) {
                    if (currentRiskSearchText) btnClearRiskSearch.classList.remove('hidden');
                    else btnClearRiskSearch.classList.add('hidden');
                }
                renderRiskCatalog();
            });
        }

        if (btnClearRiskSearch) {
            btnClearRiskSearch.addEventListener('click', () => {
                if (riskSearchInput) riskSearchInput.value = '';
                currentRiskSearchText = '';
                btnClearRiskSearch.classList.add('hidden');
                renderRiskCatalog();
            });
        }

        // Filtro por categoria
        riskCategoryPills.forEach(pill => {
            pill.addEventListener('click', () => {
                riskCategoryPills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                currentRiskCategory = pill.getAttribute('data-cat');
                renderRiskCatalog();
            });
        });

        // Botão Desmarcar Todos
        if (btnClearSelectedRisks) {
            btnClearSelectedRisks.addEventListener('click', () => {
                clearRiskSelection();
            });
        }
    }

    function renderRiskCatalog() {
        if (!riskCardsGrid) return;

        const activeRisks = catalogState.riscos && catalogState.riscos.length > 0 
            ? catalogState.riscos.filter(r => r.ativo !== false) 
            : DEFAULT_RISK_CATALOG;

        const filtered = activeRisks.filter(item => {
            // Categoria
            const matchCat = currentRiskCategory === 'todos' || item.categoria === currentRiskCategory;
            // Busca textual
            const matchSearch = !currentRiskSearchText || 
                (item.risco && item.risco.toLowerCase().includes(currentRiskSearchText)) ||
                (item.efeito && item.efeito.toLowerCase().includes(currentRiskSearchText)) ||
                (item.controles && item.controles.toLowerCase().includes(currentRiskSearchText)) ||
                (item.catNome && item.catNome.toLowerCase().includes(currentRiskSearchText));
            return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            riskCardsGrid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 20px; color: #64748b;">
                    <i class="fa-solid fa-magnifying-glass" style="font-size: 24px; opacity: 0.5; margin-bottom: 6px;"></i>
                    <p>Nenhum risco encontrado para os filtros selecionados.</p>
                </div>
            `;
            return;
        }

        riskCardsGrid.innerHTML = filtered.map(item => {
            const isChecked = currentStepSelectedRiskIds.includes(item.id);
            const iconClass = item.icone || 'fa-solid fa-triangle-exclamation';
            const catLabel = item.catNome || item.categoria || 'Geral';
            return `
                <label class="risk-card-item ${isChecked ? 'selected' : ''}" data-risk-id="${item.id}">
                    <input type="checkbox" value="${item.id}" ${isChecked ? 'checked' : ''}>
                    <div class="risk-card-content">
                        <span class="risk-card-title">${escapeHtml(item.risco)}</span>
                        <span class="risk-card-cat"><i class="${iconClass}"></i> ${escapeHtml(catLabel)}</span>
                        <span class="risk-card-effect-hint"><strong>Efeito:</strong> ${escapeHtml(item.efeito || '-')}</span>
                    </div>
                </label>
            `;
        }).join('');

        // Event listeners de toggle nos checkboxes
        riskCardsGrid.querySelectorAll('input[type="checkbox"]').forEach(chk => {
            chk.addEventListener('change', (e) => {
                const riskId = e.target.value;
                if (e.target.checked) {
                    if (!currentStepSelectedRiskIds.includes(riskId)) {
                        currentStepSelectedRiskIds.push(riskId);
                    }
                } else {
                    currentStepSelectedRiskIds = currentStepSelectedRiskIds.filter(id => id !== riskId);
                }
                updateRiskSelectionOutputs();
                // Atualiza classe selected do card
                const card = e.target.closest('.risk-card-item');
                if (card) {
                    if (e.target.checked) card.classList.add('selected');
                    else card.classList.remove('selected');
                }
            });
        });
    }

    function updateRiskSelectionOutputs() {
        const count = currentStepSelectedRiskIds.length;
        
        // Atualiza contador
        if (riskSelectedCounter) {
            if (count === 0) {
                riskSelectedCounter.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <span>Nenhum risco selecionado</span>`;
                riskSelectedCounter.classList.remove('has-selection');
            } else if (count === 1) {
                riskSelectedCounter.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <span>1 risco selecionado (gerará 1 item na matriz)</span>`;
                riskSelectedCounter.classList.add('has-selection');
            } else {
                riskSelectedCounter.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <span><strong>${count} riscos selecionados</strong> (gerará <strong>${count} passos individuais</strong> na matriz)</span>`;
                riskSelectedCounter.classList.add('has-selection');
            }
        }

        // Atualiza texto do botão de inserção
        if (btnAddStep) {
            if (count === 0) {
                btnAddStep.innerHTML = `<i class="fa-solid fa-plus-circle"></i> Inserir Passo na Matriz`;
            } else if (count === 1) {
                btnAddStep.innerHTML = `<i class="fa-solid fa-plus-circle"></i> Inserir 1 Passo na Matriz`;
            } else {
                btnAddStep.innerHTML = `<i class="fa-solid fa-layer-group"></i> Inserir ${count} Passos na Matriz (${count} Itens Individuais)`;
            }
        }

        const activeRisks = catalogState.riscos && catalogState.riscos.length > 0 
            ? catalogState.riscos 
            : DEFAULT_RISK_CATALOG;
        const selectedItems = activeRisks.filter(item => currentStepSelectedRiskIds.includes(item.id));

        // Renderiza Chips
        if (selectedRiskChips) {
            if (selectedItems.length === 0) {
                selectedRiskChips.innerHTML = `<span style="font-size: 11.5px; color: #94a3b8; font-style: italic;">Nenhum risco marcado no checklist acima.</span>`;
            } else {
                selectedRiskChips.innerHTML = selectedItems.map((item, idx) => `
                    <span class="risk-tag-chip">
                        <strong style="background: rgba(0,0,0,0.1); padding: 1px 5px; border-radius: 4px; font-size: 10.5px;">#${idx + 1}</strong>
                        <i class="${item.icone || 'fa-solid fa-triangle-exclamation'}"></i> ${escapeHtml(item.risco)}
                        <span class="btn-remove-tag" data-risk-id="${item.id}" title="Remover"><i class="fa-solid fa-xmark"></i></span>
                    </span>
                `).join('');

                selectedRiskChips.querySelectorAll('.btn-remove-tag').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const rId = btn.getAttribute('data-risk-id');
                        currentStepSelectedRiskIds = currentStepSelectedRiskIds.filter(id => id !== rId);
                        renderRiskCatalog();
                        updateRiskSelectionOutputs();
                    });
                });
            }
        }
    }

    function clearRiskSelection() {
        currentStepSelectedRiskIds = [];
        renderRiskCatalog();
        updateRiskSelectionOutputs();
    }

    if (btnAddStep) {
        btnAddStep.addEventListener('click', () => {
            const passo = document.getElementById('step-passo').value.trim();
            const recursos = document.getElementById('step-recursos').value.trim();
            const riscosManual = document.getElementById('step-riscos') ? document.getElementById('step-riscos').value.trim() : '';
            const controlesManual = document.getElementById('step-controles') ? document.getElementById('step-controles').value.trim() : '';

            if (!passo) {
                alert('Por favor, informe a descrição do Passo da Atividade.');
                document.getElementById('step-passo').focus();
                return;
            }

            const apr = getActiveApr();
            if (!apr) return;

            if (!Array.isArray(apr.steps)) {
                apr.steps = [];
            }

            const activeRisks = catalogState.riscos && catalogState.riscos.length > 0 
                ? catalogState.riscos 
                : DEFAULT_RISK_CATALOG;
            const selectedItems = activeRisks.filter(item => currentStepSelectedRiskIds.includes(item.id));

            if (selectedItems.length > 0) {
                // Insere CADA RISCO como um item individual na matriz
                selectedItems.forEach(item => {
                    apr.steps.push({
                        id: 'step_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
                        it: apr.steps.length + 1,
                        passo: passo,
                        recursos: recursos,
                        riscos: `${item.risco} (Efeito: ${item.efeito || '-'})`,
                        controles: item.controles || '-'
                    });
                });

                showToastMessage(`${selectedItems.length} passo(s) inserido(s) com sucesso na Matriz de Riscos!`);
            } else if (riscosManual && controlesManual) {
                // Inserção manual caso nenhum card tenha sido selecionado
                apr.steps.push({
                    id: 'step_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
                    it: apr.steps.length + 1,
                    passo: passo,
                    recursos: recursos,
                    riscos: riscosManual,
                    controles: controlesManual
                });

                showToastMessage('1 passo manual adicionado com sucesso à Matriz!');
            } else {
                alert('Por favor, selecione ao menos um risco no checklist acima para inserir os passos correspondentes.');
                return;
            }

            // Limpa formulário e seleção de riscos para o próximo passo
            document.getElementById('step-passo').value = '';
            document.getElementById('step-recursos').value = '';
            clearRiskSelection();

            saveStateToStorage(false);
            renderStepsList();
        });
    }

    if (btnClearSteps) {
        btnClearSteps.addEventListener('click', () => {
            const apr = getActiveApr();
            if (!apr || !apr.steps || apr.steps.length === 0) return;
            if (confirm('Deseja realmente limpar todos os passos desta APR?')) {
                apr.steps = [];
                saveStateToStorage(false);
                renderStepsList();
                showToastMessage('Matriz de passos limpa.');
            }
        });
    }

    function renderStepsList() {
        const apr = getActiveApr();
        const steps = apr && Array.isArray(apr.steps) ? apr.steps : [];

        if (badgePassosCount) badgePassosCount.textContent = steps.length;

        if (!stepsListContainer) return;

        if (steps.length === 0) {
            stepsListContainer.innerHTML = `
                <div class="empty-steps-state">
                    <i class="fa-solid fa-list-check"></i>
                    <p>Nenhum passo adicionado ainda.</p>
                    <small>Preencha os campos acima, selecione os riscos e clique em "Inserir Passo na Matriz"</small>
                </div>
            `;
            return;
        }

        stepsListContainer.innerHTML = steps.map((st, index) => `
            <div class="step-item-card" data-step-id="${st.id}">
                <div class="step-badge">#${index + 1}</div>
                <div class="step-card-content">
                    <div class="step-card-row">
                        <strong>Passo / Atividade:</strong>
                        <span>${escapeHtml(st.passo || '-')}</span>
                    </div>
                    ${st.recursos ? `
                    <div class="step-card-row text-muted">
                        <strong>Recursos / Equipamentos:</strong>
                        <span>${escapeHtml(st.recursos)}</span>
                    </div>` : ''}
                    <div class="step-card-row" style="color: #dc2626;">
                        <strong>Perigo / Risco & Efeito:</strong>
                        <span>${escapeHtml(st.riscos || '-')}</span>
                    </div>
                    <div class="step-card-row" style="color: #166534;">
                        <strong>Medidas de Controle:</strong>
                        <span>${escapeHtml(st.controles || '-')}</span>
                    </div>
                </div>
                <button type="button" class="btn-step-delete" data-step-id="${st.id}" title="Excluir este passo">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `).join('');

        stepsListContainer.querySelectorAll('.btn-step-delete').forEach(btn => {
            btn.addEventListener('click', () => {
                const sId = btn.getAttribute('data-step-id');
                const a = getActiveApr();
                if (a && a.steps) {
                    a.steps = a.steps.filter(s => s.id !== sId);
                    a.steps.forEach((s, idx) => s.it = idx + 1);
                    saveStateToStorage(false);
                    renderStepsList();
                }
            });
        });
    }

    // --- ASSINATURAS DIGITAIS & EQUIPE ---
    function setupSignaturePads() {
        initCanvasPad(canvasLider, ctxLider);
        initCanvasPad(canvasDono, ctxDono);
        initCanvasPad(canvasMember, ctxMember);

        if (btnClearSigLider) {
            btnClearSigLider.addEventListener('click', () => {
                clearCanvas(canvasLider, ctxLider);
                const apr = getActiveApr();
                if (apr) apr.liderSigData = null;
                saveCurrentFormToState();
            });
        }
        if (btnClearSigDono) {
            btnClearSigDono.addEventListener('click', () => {
                clearCanvas(canvasDono, ctxDono);
                const apr = getActiveApr();
                if (apr) apr.donoAreaSigData = null;
                saveCurrentFormToState();
            });
        }
        if (btnClearSigMember) {
            btnClearSigMember.addEventListener('click', () => clearCanvas(canvasMember, ctxMember));
        }

        if (btnAddMember) {
            btnAddMember.addEventListener('click', () => {
                const nome = getInputValue('member-name');
                const empresa = getInputValue('member-empresa') || 'Vetria Mineração';

                if (!nome) {
                    alert('Por favor, informe o nome do colaborador.');
                    document.getElementById('member-name').focus();
                    return;
                }

                if (isCanvasEmpty(canvasMember)) {
                    alert('A assinatura digital do participante é obrigatória.');
                    return;
                }

                const sigData = canvasMember.toDataURL('image/png');

                const apr = getActiveApr();
                if (!apr) return;

                if (!Array.isArray(apr.members)) apr.members = [];

                apr.members.push({
                    id: 'mem_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
                    nome: nome,
                    empresa: empresa,
                    sigData: sigData
                });

                setInputValue('member-name', '');
                clearCanvas(canvasMember, ctxMember);

                saveStateToStorage(false);
                renderMembersList();
                showToastMessage(`Participante "${nome}" adicionado com sucesso!`);
            });
        }
    }

    function initCanvasPad(canvas, ctx) {
        if (!canvas || !ctx) return;

        let isDrawing = false;
        let lastX = 0;
        let lastY = 0;

        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        function getPos(e) {
            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;

            if (e.touches && e.touches.length > 0) {
                return {
                    x: (e.touches[0].clientX - rect.left) * scaleX,
                    y: (e.touches[0].clientY - rect.top) * scaleY
                };
            }
            return {
                x: (e.clientX - rect.left) * scaleX,
                y: (e.clientY - rect.top) * scaleY
            };
        }

        function startDrawing(e) {
            isDrawing = true;
            const pos = getPos(e);
            lastX = pos.x;
            lastY = pos.y;
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            if (e.type === 'touchstart') e.preventDefault();
        }

        function draw(e) {
            if (!isDrawing) return;
            const pos = getPos(e);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
            lastX = pos.x;
            lastY = pos.y;
            if (e.type === 'touchmove') e.preventDefault();
        }

        function stopDrawing() {
            if (isDrawing) {
                isDrawing = false;
                ctx.closePath();
                saveCurrentFormToState();
            }
        }

        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseleave', stopDrawing);

        canvas.addEventListener('touchstart', startDrawing, { passive: false });
        canvas.addEventListener('touchmove', draw, { passive: false });
        canvas.addEventListener('touchend', stopDrawing);
    }

    function clearCanvas(canvas, ctx) {
        if (!canvas || !ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    function isCanvasEmpty(canvas) {
        if (!canvas) return true;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        const pixelBuffer = new Uint32Array(
            ctx.getImageData(0, 0, canvas.width, canvas.height).data.buffer
        );
        return !pixelBuffer.some(color => color !== 0);
    }

    function loadCanvasImage(canvas, ctx, dataUrl) {
        if (!canvas || !ctx || !dataUrl) return;
        const img = new Image();
        img.onload = function () {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
        };
        img.src = dataUrl;
    }

    function renderMembersList() {
        const apr = getActiveApr();
        const members = apr && Array.isArray(apr.members) ? apr.members : [];

        if (!membersListContainer) return;

        if (members.length === 0) {
            membersListContainer.innerHTML = `
                <div class="empty-steps-state">
                    <i class="fa-solid fa-user-group"></i>
                    <p>Nenhum participante adicionado ainda.</p>
                </div>
            `;
            return;
        }

        membersListContainer.innerHTML = members.map((mem, idx) => `
            <div class="member-item-row" data-member-id="${mem.id}">
                <div class="member-idx">#${idx + 1}</div>
                <div class="member-details">
                    <strong>${escapeHtml(mem.nome)}</strong>
                    <small>${escapeHtml(mem.empresa || 'Vetria Mineração')}</small>
                </div>
                <div class="member-sig-thumb">
                    <img src="${mem.sigData}" alt="Assinatura">
                </div>
                <button type="button" class="btn-step-delete btn-del-member" data-member-id="${mem.id}" title="Remover participante">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `).join('');

        membersListContainer.querySelectorAll('.btn-del-member').forEach(btn => {
            btn.addEventListener('click', () => {
                const mId = btn.getAttribute('data-member-id');
                const a = getActiveApr();
                if (a && a.members) {
                    a.members = a.members.filter(m => m.id !== mId);
                    saveStateToStorage(false);
                    renderMembersList();
                }
            });
        });
    }

    // --- VISUALIZAR FICHA OFICIAL A4 ---
    function updateOfficialDocView() {
        const apr = getActiveApr();
        if (!apr) return;

        // Cabeçalho Oficial
        setText('doc-data', apr.data ? formatDateBR(apr.data) : '-');
        setText('doc-hora', apr.hora || '-');
        setText('doc-empresa', apr.empresa || 'Vetria Mineração');
        setText('doc-area', apr.area || '-');
        setText('doc-atividade', apr.atividade || '-');
        setText('doc-ist', apr.ist || '-');

        // Análise Pessoal
        setDocYn('doc-chk-bem', apr.checkBem);
        setDocYn('doc-chk-ferr', apr.checkFerramentas);
        setDocYn('doc-chk-conheco', apr.checkConheco);
        setDocYn('doc-chk-sabem', apr.checkSabemLocal);
        setDocYn('doc-chk-hab', apr.checkHabilitado);
        setDocYn('doc-chk-rota', apr.checkRotaFuga);

        setText('doc-emerg-acionar', apr.emergenciaAcionar || 'BRIGADA DE EMERGÊNCIA');
        setText('doc-emerg-ramal', apr.emergenciaRamal || 'CANAL 1 DO RÁDIO');

        // Áreas Classificadas / Restritas
        const areas = apr.areasRestritas || [];
        setDocCheck('doc-rest-rejeitos', areas.includes('Área de Rejeitos'), 'Área de Rejeitos');
        setDocCheck('doc-rest-planta', areas.includes('Planta de beneficiamento'), 'Planta de beneficiamento');
        setDocCheck('doc-rest-estocagem', areas.includes('Pátio de estocagem'), 'Pátio de estocagem');
        setDocCheck('doc-rest-ccm', areas.includes('Sala elétrica – CCM'), 'Sala elétrica – CCM');
        setDocCheck('doc-rest-subestacao', areas.includes('Subestações'), 'Subestações');
        setDocCheck('doc-rest-lavra', areas.includes('Área da lavra'), 'Área da lavra');
        setDocCheck('doc-rest-combustivel', areas.includes('Posto de combustível'), 'Posto de combustível');
        const isOutrosArea = areas.includes('Outros') || Boolean(apr.areaRestritaOutros);
        const txtOutrosArea = apr.areaRestritaOutros ? `: ${apr.areaRestritaOutros}` : ': -';
        setDocCheck('doc-rest-outros', isOutrosArea, 'Outros' + txtOutrosArea);

        // Natureza
        const nat = apr.naturezaAtividade || 'Há na Matriz de Avaliação de Riscos';
        setDocRadio('doc-nat-ha', nat === 'Há na Matriz de Avaliação de Riscos', 'Há na Matriz de Avaliação de Riscos');
        setDocRadio('doc-nat-naoha', nat !== 'Há na Matriz de Avaliação de Riscos', 'Não Há na Matriz de Avaliação de Riscos');

        // PT Requeridas
        const pts = apr.ptReq || [];
        setDocCheck('doc-pt-quente', pts.includes('Trabalho a quente') || pts.includes('Serviço a quente'), 'Trabalho a quente');
        setDocCheck('doc-pt-altura', pts.includes('Trabalho em altura'), 'Trabalho em altura');
        setDocCheck('doc-pt-explosivos', pts.includes('Explosivos'), 'Explosivos');
        setDocCheck('doc-pt-energias', pts.includes('Energias perigosas') || pts.includes('Média e alta tensão - NR10'), 'Energias perigosas');
        setDocCheck('doc-pt-quimicos', pts.includes('Sustância químicas e perigosas') || pts.includes('Substâncias químicas perigosas'), 'Sustância químicas e perigosas');
        setDocCheck('doc-pt-escavacao', pts.includes('Escavação') || pts.includes('Escavação acima de 1,5m'), 'Escavação');
        setDocCheck('doc-pt-carga', pts.includes('Movimentação de carga') || pts.includes('Içamento'), 'Movimentação de carga');
        setDocCheck('doc-pt-confinado', pts.includes('Espaço Confinado'), 'Espaço Confinado');
        const isPtOutros = pts.includes('Outros') || Boolean(apr.ptOutrosDesc);
        const txtPtOutros = apr.ptOutrosDesc ? `: ${apr.ptOutrosDesc}` : '';
        setDocCheck('doc-pt-outros', isPtOutros, 'Outros' + txtPtOutros);

        // EPIs & EPCs
        const epis = apr.episSel || [];
        const epcs = apr.epcsSel || [];

        // EPIs
        setDocCheck('doc-epi-calcado', epis.includes('Botina de segurança') || epis.includes('Calçado de segurança'), 'Botina de segurança');
        setDocCheck('doc-epi-botina-pvc', epis.includes('Botina de PVC'), 'Botina de PVC');
        setDocCheck('doc-epi-capacete', epis.includes('Capacete com jugular'), 'Capacete com jugular');
        setDocCheck('doc-epi-oculos', epis.includes('Óculos de proteção / incolor / escuro') || epis.includes('Óculos de Segurança'), 'Óculos de proteção');
        setDocCheck('doc-epi-sobrepor', epis.includes('Óculos sobrepor'), 'Óculos sobrepor');
        setDocCheck('doc-epi-ampla', epis.includes('Óculos de Ampla Visão'), 'Óculos de Ampla Visão');
        setDocCheck('doc-epi-facial', epis.includes('Protetor Facial'), 'Protetor Facial');
        setDocCheck('doc-epi-solda', epis.includes('Máscara de solda'), 'Máscara de solda');
        setDocCheck('doc-epi-auditivo', epis.includes('Protetor Auditivo'), 'Protetor Auditivo');
        setDocCheck('doc-epi-resp-semi', epis.includes('Respirador semifacial'), 'Respirador semifacial');
        setDocCheck('doc-epi-respirador', epis.includes('Respirador Contra Poeira'), 'Resp. Contra Poeira');
        setDocCheck('doc-epi-perneira', epis.includes('Perneira / Raspa / PVC'), 'Perneira/Raspa/PVC');
        setDocCheck('doc-epi-raspa', epis.includes('Luva de raspa'), 'Luva de raspa');
        setDocCheck('doc-epi-vaqueta', epis.includes('Luva de Vaqueta'), 'Luva de Vaqueta');
        setDocCheck('doc-epi-pvc', epis.includes('Luva de PVC'), 'Luva de PVC');
        setDocCheck('doc-epi-nitrilica', epis.includes('Luva nitrílica'), 'Luva nitrílica');
        setDocCheck('doc-epi-anticorte', epis.includes('Luva anti corte'), 'Luva anti corte');
        setDocCheck('doc-epi-cobertura', epis.includes('Luva de cobertura / elétrica'), 'Luva cobertura/elétr.');
        setDocCheck('doc-epi-luva300', epis.includes('Luva para 300V'), 'Luva para 300V');
        setDocCheck('doc-epi-luva13', epis.includes('Luva isolante de alta tensão') || epis.includes('Luva acima de 13,8 kV'), 'Luva isolante alta tensão');
        setDocCheck('doc-epi-mangote', epis.includes('Mangote de Couro'), 'Mangote de Couro');
        setDocCheck('doc-epi-avental', epis.includes('Avental de Couro'), 'Avental de Couro');
        setDocCheck('doc-epi-jaqueta', epis.includes('Jaqueta de couro vagueta') || epis.includes('Jaqueta de couro vaqueta'), 'Jaqueta couro vagueta');
        setDocCheck('doc-epi-chuva', epis.includes('Capa de chuva'), 'Capa de chuva');
        setDocCheck('doc-epi-balaclava', epis.includes('Balaclava'), 'Balaclava');
        setDocCheck('doc-epi-cinto', epis.includes('Cinto de Segurança com 2 talabartes'), 'Cinto Seg. c/ 2 talabartes');
        setDocCheck('doc-epi-talabarte-corda', epis.includes('Talabarte em corda'), 'Talabarte em corda');
        setDocCheck('doc-epi-arco2', epis.includes('Roupa p/ proteção arco elétrico classe 2'), 'Roupa arco elétr. cl. 2');
        setDocCheck('doc-epi-arco4', epis.includes('Roupa p/ proteção arco elétrico classe 4'), 'Roupa arco elétr. cl. 4');
        setDocCheck('doc-epi-capuz4', epis.includes('Capuz Classe 4'), 'Capuz Classe 4');

        // EPCs
        setDocCheck('doc-epc-trava-quedas', epcs.includes('Trava quedas') || epis.includes('Trava quedas'), 'Trava quedas');
        setDocCheck('doc-epc-ancoragem', epcs.includes('Anel de ancoragem') || epis.includes('Anel de ancoragem'), 'Anel de ancoragem');
        setDocCheck('doc-epc-linha-vida', epcs.includes('Linha de vida') || epis.includes('Linha de vida'), 'Linha de vida');
        setDocCheck('doc-epc-guarda-corpo', epcs.includes('Guarda corpo e corrimão') || epis.includes('Guarda corpo e corrimão'), 'Guarda corpo / corrimão');
        setDocCheck('doc-epc-cones', epcs.includes('Cones') || epis.includes('Cones'), 'Cones');
        setDocCheck('doc-epc-tapume', epcs.includes('Tela tapume') || epis.includes('Tela tapume'), 'Tela tapume');
        setDocCheck('doc-epc-pontaletes', epcs.includes('Pontaletes') || epis.includes('Pontaletes'), 'Pontaletes');
        setDocCheck('doc-epc-ventilacao', epcs.includes('Sistemas de ventilação/exaustão') || epis.includes('Sistemas de ventilação/exaustão'), 'Sist. ventilação/exaustão');
        setDocCheck('doc-epc-extintores', epcs.includes('Extintores e sistemas de combate a incêndio') || epis.includes('Extintores e sistemas de combate a incêndio'), 'Extintores / Sist. Incêndio');
        setDocCheck('doc-epc-aterramento', epcs.includes('Sistema de aterramento') || epis.includes('Aterramento Temporário'), 'Sistema de aterramento');
        setDocCheck('doc-epc-dispositivos', epcs.includes('Dispositivos elétricos') || epis.includes('Dispositivos elétricos'), 'Dispositivos elétricos');
        setDocCheck('doc-epc-cadeado', epcs.includes('Cadeado de segurança / Bloqueio LOTO') || epis.includes('Cadeado de segurança'), 'Cadeado seg. / LOTO');
        setDocCheck('doc-epc-detector', epcs.includes('Detector de Tensão / Ferramenta Isolante') || epcs.includes('Detector de Tensão') || epcs.includes('Ferramenta Isolante p/ 1000V') || epis.includes('Detector de Tensão') || epis.includes('Ferramenta Isolante p/ 1000V'), 'Detector tensão / Ferr. isol.');
        const isEpiOutros = Boolean(apr.episOutrosDesc) || epis.includes('Outros');
        const txtEpiOutros = apr.episOutrosDesc ? `: ${apr.episOutrosDesc}` : ': ______';
        setDocCheck('doc-epi-outros', isEpiOutros, 'Outros' + txtEpiOutros);

        // Direito de Recusa
        setDocYn('doc-recusa-status', apr.direitoRecusaAplicavel);
        setText('doc-recusa-motivo', apr.recusaMotivo || 'Nenhum motivo alegado.');
        setDocYn('doc-recusa-soluc', apr.recusaSolucionado);
        setText('doc-recusa-superv', apr.recusaSupervisor || '-');

        // PÁGINA 2: Matriz de Riscos (até 18 linhas formatadas)
        const stepsBody = document.getElementById('doc-table-steps-body');
        const steps = apr.steps || [];
        let rowsHtml = '';
        const totalRows = Math.max(18, steps.length);

        for (let i = 0; i < totalRows; i++) {
            const st = steps[i];
            if (st) {
                rowsHtml += `
                    <tr>
                        <td style="text-align: center; font-weight: bold;">${st.it || (i + 1)}</td>
                        <td>${escapeHtml(st.passo || '')}</td>
                        <td>${escapeHtml(st.recursos || '')}</td>
                        <td>${escapeHtml(st.riscos || '')}</td>
                        <td>${escapeHtml(st.controles || '')}</td>
                    </tr>
                `;
            } else {
                // Linha vazia
                rowsHtml += `
                    <tr style="height: 18px;">
                        <td style="text-align: center; color: #999;">${i + 1}</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                `;
            }
        }
        if (stepsBody) stepsBody.innerHTML = rowsHtml;

        // Equipe de Execução (Grade de 2 colunas: Nomes | Assinatura | Empresa | Nomes | Assinatura | Empresa)
        const membersBody = document.getElementById('doc-table-members-body');
        const members = apr.members || [];
        let membersHtml = '';
        const memberPairsCount = Math.max(5, Math.ceil(members.length / 2));

        for (let i = 0; i < memberPairsCount; i++) {
            const m1 = members[i * 2];
            const m2 = members[i * 2 + 1];

            membersHtml += `
                <tr style="height: 22px;">
                    <td style="padding: 2px 4px;">${m1 ? escapeHtml(m1.nome) : ''}</td>
                    <td style="text-align: center; vertical-align: middle; padding: 2px;">
                        ${m1 && m1.sigData ? `<img src="${m1.sigData}" style="max-height: 20px; max-width: 100px; display: inline-block;">` : (m1 ? '<span style="font-size: 8px; color: #666;">Assinado</span>' : '')}
                    </td>
                    <td style="padding: 2px 4px;">${m1 ? escapeHtml(m1.empresa || 'Vetria Mineração') : ''}</td>

                    <td style="padding: 2px 4px;">${m2 ? escapeHtml(m2.nome) : ''}</td>
                    <td style="text-align: center; vertical-align: middle; padding: 2px;">
                        ${m2 && m2.sigData ? `<img src="${m2.sigData}" style="max-height: 20px; max-width: 100px; display: inline-block;">` : (m2 ? '<span style="font-size: 8px; color: #666;">Assinado</span>' : '')}
                    </td>
                    <td style="padding: 2px 4px;">${m2 ? escapeHtml(m2.empresa || 'Vetria Mineração') : ''}</td>
                </tr>
            `;
        }
        if (membersBody) membersBody.innerHTML = membersHtml;

        // Responsáveis & Assinaturas
        setText('doc-lider-nome', apr.liderNome || '-');
        const sigLiderWrap = document.getElementById('doc-lider-sig-img');
        if (sigLiderWrap) {
            if (apr.liderSigData) {
                sigLiderWrap.innerHTML = `<img src="${apr.liderSigData}" alt="Assinatura Representante" style="max-height: 45px; max-width: 250px; display: block; margin-top: 4px;">`;
            } else {
                sigLiderWrap.innerHTML = `<span style="color:#94a3b8; font-style:italic; font-size:10px;">(Pendente Assinatura)</span>`;
            }
        }

        setText('doc-dono-area-nome', apr.donoAreaNome || '-');
        const sigDonoWrap = document.getElementById('doc-dono-sig-img');
        if (sigDonoWrap) {
            if (apr.donoAreaSigData) {
                sigDonoWrap.innerHTML = `<img src="${apr.donoAreaSigData}" alt="Assinatura Dono da Área" style="max-height: 45px; max-width: 250px; display: block; margin-top: 4px;">`;
            } else {
                sigDonoWrap.innerHTML = `<span style="color:#94a3b8; font-style:italic; font-size:10px;">(Pendente Assinatura)</span>`;
            }
        }
    }

    function setDocCheck(elementId, isChecked, labelText) {
        const el = document.getElementById(elementId);
        if (!el) return;
        el.textContent = (isChecked ? '[X] ' : '[ ] ') + labelText;
        if (isChecked) {
            el.style.fontWeight = 'bold';
            el.style.color = '#000000';
        } else {
            el.style.fontWeight = 'normal';
            el.style.color = '#475569';
        }
    }

    function setDocRadio(elementId, isChecked, labelText) {
        const el = document.getElementById(elementId);
        if (!el) return;
        el.textContent = (isChecked ? '(X) ' : '( ) ') + labelText;
    }

    function setDocYn(elementId, value) {
        const el = document.getElementById(elementId);
        if (!el) return;
        const isSim = value === 'Sim';
        el.innerHTML = isSim ? '<span style="color: #166534; font-weight: bold;">[X] Sim</span> [ ] Não' : '[ ] Sim <span style="color: #dc2626; font-weight: bold;">[X] Não</span>';
    }

    function setText(elementId, text) {
        const el = document.getElementById(elementId);
        if (el) el.textContent = text;
    }

    function generatePdfDownload() {
        const element = document.getElementById('official-apr-doc');
        if (!element) return;

        updateOfficialDocView();

        const apr = getActiveApr();
        const datePart = apr && apr.data ? apr.data.replace(/-/g, '') : '20260925';
        const titlePart = apr && apr.atividade ? apr.atividade.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20) : 'APR';
        const filename = `APR_Vetria_${datePart}_${titlePart}.pdf`;

        const opt = {
            margin: [4, 4, 4, 4],
            filename: filename,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, logging: false },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' },
            pagebreak: { mode: ['css', 'legacy'] }
        };

        showToastMessage('Gerando PDF formatado em folha A4...');

        if (window.html2pdf) {
            window.html2pdf().set(opt).from(element).save().then(() => {
                showToastMessage('PDF baixado com sucesso!');
            }).catch(err => {
                console.error('Erro no html2pdf:', err);
                window.print();
            });
        } else {
            window.print();
        }
    }

    // --- QR CODE MODAL ---
    function openQrModal() {
        if (!modalQr) return;
        const currentUrl = window.location.href;
        if (qrCurrentUrlInput) qrCurrentUrlInput.value = currentUrl;

        if (qrContainer && window.QRCode) {
            qrContainer.innerHTML = '';
            new QRCode(qrContainer, {
                text: currentUrl,
                width: 220,
                height: 220,
                colorDark: '#0f172a',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.H
            });
        }
        modalQr.classList.remove('hidden');
    }

    function closeQrModal() {
        if (modalQr) modalQr.classList.add('hidden');
    }

    function copyQrUrl() {
        if (qrCurrentUrlInput) {
            qrCurrentUrlInput.select();
            navigator.clipboard.writeText(qrCurrentUrlInput.value).then(() => {
                showToastMessage('Link copiado para a área de transferência!');
            });
        }
    }

    function printQrSheet() {
        window.print();
    }

    // --- AUTENTICAÇÃO E CONTROLE DE ACESSO ---
    function initAuth() {
        if (formLogin) {
            formLogin.addEventListener('submit', async (e) => {
                e.preventDefault();
                const email = loginEmail ? loginEmail.value.trim() : '';
                const password = loginPassword ? loginPassword.value : '';

                if (!email || !password) {
                    showLoginError('Preencha o e-mail e a senha.');
                    return;
                }

                showLoginLoading(true);

                try {
                    // Gera o token local para esta nova sessão antes do login
                    const token = 'sess_' + Date.now() + '_' + Math.random().toString(36).substr(2, 8);
                    localStorage.setItem(LOCAL_SESSION_KEY, token);

                    const userCredential = await fbAuth.signInWithEmailAndPassword(email, password);
                    const user = userCredential.user;

                    // Registra a nova sessão no Firestore
                    const expiraEm = new Date(Date.now() + SESSION_DURATION_MS);
                    await db.collection('sessions').doc(user.uid).set({
                        uid: user.uid,
                        sessionToken: token,
                        loginEm: firebase.firestore.FieldValue.serverTimestamp(),
                        expiraEm: expiraEm.toISOString()
                    });

                    // onAuthStateChanged cuidará da inicialização e redirecionamento
                } catch (error) {
                    showLoginLoading(false);
                    console.error('Erro ao autenticar:', error);
                    let msg = 'Erro ao realizar login.';
                    if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found' || error.code === 'auth/invalid-login-credentials') {
                        msg = 'E-mail ou senha incorretos.';
                    } else if (error.code === 'auth/too-many-requests') {
                        msg = 'Muitas tentativas. Aguarde alguns minutos.';
                    } else if (error.message) {
                        msg = error.message;
                    }
                    showLoginError(msg);
                }
            });
        }

        if (btnLogout) {
            btnLogout.addEventListener('click', async () => {
                if (confirm('Deseja realmente sair do sistema?')) {
                    await handleUserLogout();
                }
            });
        }

        // Observer do Firebase Auth
        fbAuth.onAuthStateChanged(async (user) => {
            if (user) {
                try {
                    const userDoc = await db.collection('users').doc(user.uid).get();
                    let role = 'executante';
                    let nome = user.email;

                    if (userDoc.exists) {
                        const data = userDoc.data();
                        role = data.role || 'executante';
                        nome = data.nome || user.email;

                        if (data.ativo === false) {
                            await fbAuth.signOut();
                            showLoginLoading(false);
                            showLoginScreen();
                            showLoginError('Seu usuário está inativo. Contate o Administrador.');
                            return;
                        }
                    } else {
                        // Perfil não encontrado no sistema — encerra sessão por segurança
                        await fbAuth.signOut();
                        showLoginLoading(false);
                        showLoginScreen();
                        showLoginError('Perfil não encontrado. Contate o Administrador do sistema.');
                        return;
                    }

                    // Validação / Registro de Sessão
                    let localToken = localStorage.getItem(LOCAL_SESSION_KEY);
                    if (!localToken) {
                        await registerUserSession(user.uid);
                    } else {
                        const isSessionValid = await validateActiveSession(user.uid);
                        if (!isSessionValid) {
                            await fbAuth.signOut();
                            showLoginLoading(false);
                            showLoginScreen();
                            showLoginError('Sua sessão expirou ou foi conectada em outro dispositivo.');
                            return;
                        }
                    }

                    showLoginLoading(false);
                    await applyUserSession({
                        uid: user.uid,
                        role: role,
                        name: nome,
                        email: user.email
                    }, true);
                    startSessionTimers(user.uid);
                } catch (err) {
                    console.error('Erro ao processar autenticação:', err);
                    showLoginLoading(false);
                    showLoginScreen();
                }
            } else {
                showLoginLoading(false);
                showLoginScreen();
            }
        });
    }

    async function registerUserSession(uid) {
        let token = localStorage.getItem(LOCAL_SESSION_KEY);
        if (!token) {
            token = 'sess_' + Date.now() + '_' + Math.random().toString(36).substr(2, 8);
            localStorage.setItem(LOCAL_SESSION_KEY, token);
        }

        const expiraEm = new Date(Date.now() + SESSION_DURATION_MS);

        try {
            await db.collection('sessions').doc(uid).set({
                uid: uid,
                sessionToken: token,
                loginEm: firebase.firestore.FieldValue.serverTimestamp(),
                expiraEm: expiraEm.toISOString()
            });
        } catch (e) {
            console.warn('Erro ao salvar sessão:', e);
        }

        startSessionTimers(uid);
    }

    async function validateActiveSession(uid) {
        const localToken = localStorage.getItem(LOCAL_SESSION_KEY);
        if (!localToken) return true;

        try {
            const sessionDoc = await db.collection('sessions').doc(uid).get();
            if (!sessionDoc.exists) return true; // Se não tem doc de sessão, permite

            const sessData = sessionDoc.data();
            if (sessData.sessionToken && sessData.sessionToken !== localToken) {
                return false; // Desconectado por login em outro dispositivo
            }

            if (sessData.expiraEm) {
                const expDate = new Date(sessData.expiraEm);
                if (Date.now() > expDate.getTime()) {
                    return false; // Sessão expirada (2 horas)
                }
            }
            return true;
        } catch (e) {
            console.warn('Erro ao validar sessão:', e);
            return true;
        }
    }

    function startSessionTimers(uid) {
        if (sessionCheckTimer) clearInterval(sessionCheckTimer);
        if (sessionCountdownTimer) clearInterval(sessionCountdownTimer);

        if (sessionTimerEl) sessionTimerEl.classList.remove('hidden');

        // Checagem periódica a cada 60s
        sessionCheckTimer = setInterval(async () => {
            const isValid = await validateActiveSession(uid);
            if (!isValid) {
                clearInterval(sessionCheckTimer);
                clearInterval(sessionCountdownTimer);
                await fbAuth.signOut();
                showLoginScreen();
                showLoginError('Sessão encerrada (tempo expirado ou login simultâneo).');
            }
        }, SESSION_CHECK_INTERVAL_MS);

        // Contador regressivo visual no header
        const startTime = Date.now();
        sessionCountdownTimer = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const remaining = Math.max(0, SESSION_DURATION_MS - elapsed);

            const hours = Math.floor(remaining / (1000 * 60 * 60));
            const mins = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
            const secs = Math.floor((remaining % (1000 * 60)) / 1000);

            if (sessionTimerText) {
                sessionTimerText.textContent = `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            }

            if (remaining <= 0) {
                clearInterval(sessionCountdownTimer);
            }
        }, 1000);
    }

    async function handleUserLogout() {
        if (sessionCheckTimer) clearInterval(sessionCheckTimer);
        if (sessionCountdownTimer) clearInterval(sessionCountdownTimer);
        localStorage.removeItem(LOCAL_SESSION_KEY);
        await fbAuth.signOut();
        showLoginScreen();
        showToastMessage('Você saiu do sistema.');
    }

    function showLoginScreen() {
        if (loginScreen) loginScreen.classList.remove('hidden');
        if (headerUserStatus) headerUserStatus.classList.add('hidden');
        if (sessionTimerEl) sessionTimerEl.classList.add('hidden');
    }

    function hideLoginScreen() {
        if (loginScreen) loginScreen.classList.add('hidden');
        if (headerUserStatus) headerUserStatus.classList.remove('hidden');
    }

    function showLoginLoading(show) {
        if (loginLoading) {
            if (show) loginLoading.classList.remove('hidden');
            else loginLoading.classList.add('hidden');
        }
        if (btnLoginSubmit) btnLoginSubmit.disabled = show;
        if (loginError) loginError.classList.add('hidden');
    }

    function showLoginError(msg) {
        if (loginErrorText) loginErrorText.textContent = msg;
        if (loginError) loginError.classList.remove('hidden');
    }

    async function applyUserSession(user, redirect = true) {
        currentUser = user;

        // Atualiza badge do header
        if (headerUserBadge) {
            const roleConfig = {
                admin: { class: 'badge-admin', icon: 'fa-user-shield', label: 'Administrador' },
                gestor: { class: 'badge-gestor', icon: 'fa-user-tie', label: 'Gestor' },
                analista: { class: 'badge-analista', icon: 'fa-user-pen', label: user.name || 'Analista de Segurança' },
                executante: { class: 'badge-executante', icon: 'fa-user-gear', label: user.name || 'Executante' }
            };
            const cfg = roleConfig[user.role] || roleConfig.executante;
            headerUserBadge.className = 'user-role-badge ' + cfg.class;
            headerUserBadge.innerHTML = `<i class="fa-solid ${cfg.icon}"></i> <span id="header-user-name">${escapeHtml(cfg.label)}</span>`;
        }

        // Controles de UI por perfil
        const collaboratorBar = document.getElementById('collaborator-bar');
        const formNavTabs = document.querySelectorAll('.nav-tab[data-tab="tab-identificacao"], .nav-tab[data-tab="tab-regras"], .nav-tab[data-tab="tab-epis"], .nav-tab[data-tab="tab-matriz"], .nav-tab[data-tab="tab-equipe"]');
        const tabVisualizarBtn = document.querySelector('.nav-tab[data-tab="tab-visualizar"]');

        if (user.role === 'admin') {
            // Admin: vê painel de gestão + aba de usuários + catálogo, não preenche APRs
            if (tabBtnAdmin) tabBtnAdmin.classList.remove('hidden');
            if (tabBtnUsuarios) tabBtnUsuarios.classList.remove('hidden');
            if (tabBtnCatalogo) tabBtnCatalogo.classList.remove('hidden');
            if (collaboratorBar) collaboratorBar.classList.add('hidden');
            if (btnSave) btnSave.classList.add('hidden');
            if (btnDeleteApr) btnDeleteApr.classList.add('hidden');
            formNavTabs.forEach(t => t.classList.add('hidden'));
            if (tabVisualizarBtn) tabVisualizarBtn.classList.remove('hidden');
        } else if (user.role === 'gestor') {
            // Gestor: vê painel de gestão, não edita/exclui APRs, sem aba de usuários/catálogo
            if (tabBtnAdmin) tabBtnAdmin.classList.remove('hidden');
            if (tabBtnUsuarios) tabBtnUsuarios.classList.add('hidden');
            if (tabBtnCatalogo) tabBtnCatalogo.classList.add('hidden');
            if (collaboratorBar) collaboratorBar.classList.add('hidden');
            if (btnSave) btnSave.classList.add('hidden');
            if (btnDeleteApr) btnDeleteApr.classList.add('hidden');
            formNavTabs.forEach(t => t.classList.add('hidden'));
            if (tabVisualizarBtn) tabVisualizarBtn.classList.remove('hidden');
        } else if (user.role === 'analista') {
            // Analista: cuida do Catálogo e Configurações + Visualização da Ficha Oficial (A4)
            if (tabBtnAdmin) tabBtnAdmin.classList.add('hidden');
            if (tabBtnUsuarios) tabBtnUsuarios.classList.add('hidden');
            if (tabBtnCatalogo) tabBtnCatalogo.classList.remove('hidden');
            if (collaboratorBar) collaboratorBar.classList.add('hidden');
            if (btnSave) btnSave.classList.add('hidden');
            if (btnDeleteApr) btnDeleteApr.classList.add('hidden');
            formNavTabs.forEach(t => t.classList.add('hidden'));
            if (tabVisualizarBtn) tabVisualizarBtn.classList.remove('hidden');
        } else {
            // Executante: preenche APR, sem painel de gestão, sem excluir, sem catálogo
            if (tabBtnAdmin) tabBtnAdmin.classList.add('hidden');
            if (tabBtnUsuarios) tabBtnUsuarios.classList.add('hidden');
            if (tabBtnCatalogo) tabBtnCatalogo.classList.add('hidden');
            if (collaboratorBar) collaboratorBar.classList.remove('hidden');
            if (btnSave) btnSave.classList.remove('hidden');
            if (btnDeleteApr) btnDeleteApr.classList.add('hidden'); // Executante NÃO exclui
            formNavTabs.forEach(t => t.classList.remove('hidden'));
        }

        hideLoginScreen();

        // Carrega Catálogos Mestres e APRs do Firestore
        await loadAllCatalogsFromFirestore();
        await loadAprsFromFirestore();

        if (redirect) {
            if (user.role === 'admin') {
                switchTab('tab-admin');
                renderAdminDashboard();
                showToastMessage(`Bem-vindo, ${escapeHtml(user.name || 'Administrador')}!`);
            } else if (user.role === 'gestor') {
                switchTab('tab-admin');
                renderAdminDashboard();
                showToastMessage(`Bem-vindo, ${escapeHtml(user.name || 'Gestor')}!`);
            } else if (user.role === 'analista') {
                switchTab('tab-catalogo');
                renderCatalogDashboard();
                showToastMessage(`Bem-vindo, ${escapeHtml(user.name || 'Analista')}!`);
            } else {
                switchTab('tab-identificacao');
                showToastMessage(`Acesso liberado, ${escapeHtml(user.name || 'Executante')}!`);
            }
        } else {
            if (user.role === 'admin' || user.role === 'gestor') {
                renderAdminDashboard();
            } else if (user.role === 'analista') {
                renderCatalogDashboard();
            }
        }
    }

    // --- MÓDULO DO ADMINISTRADOR (DASHBOARD & GESTÃO) ---
    function renderAdminDashboard() {
        const total = aprState.aprs ? aprState.aprs.length : 0;
        if (badgeAdminAprsCount) badgeAdminAprsCount.textContent = total;
        if (kpiTotalAprs) kpiTotalAprs.textContent = total;

        // Hoje
        const todayStr = new Date().toISOString().split('T')[0];
        const todayCount = aprState.aprs.filter(a => a.data === todayStr).length;
        if (kpiTodayAprs) kpiTodayAprs.textContent = todayCount;

        // Dever de Recusa
        const recusaCount = aprState.aprs.filter(a => a.direitoRecusaAplicavel === 'Sim').length;
        if (kpiRecusaAprs) kpiRecusaAprs.textContent = recusaCount;

        // Áreas únicas
        const areasSet = new Set();
        aprState.aprs.forEach(a => {
            if (a.area && a.area.trim()) areasSet.add(a.area.trim());
        });
        if (kpiAreasCount) kpiAreasCount.textContent = areasSet.size;

        populateAdminAreaFilter(Array.from(areasSet));
        renderAdminDashboardList();
    }

    function populateAdminAreaFilter(areas) {
        if (!adminFilterArea) return;
        const currentVal = adminFilterArea.value;
        adminFilterArea.innerHTML = '<option value="">Todas as Áreas</option>';
        areas.forEach(ar => {
            const opt = document.createElement('option');
            opt.value = ar;
            opt.textContent = ar;
            if (ar === currentVal) opt.selected = true;
            adminFilterArea.appendChild(opt);
        });
    }

    function renderAdminDashboardList() {
        if (!adminAprsList) return;

        const searchText = adminFilterSearch ? adminFilterSearch.value.trim().toLowerCase() : '';
        const filterArea = adminFilterArea ? adminFilterArea.value : '';
        const filterRecusa = adminFilterRecusa ? adminFilterRecusa.value : '';
        const filterPeriodo = adminFilterData ? adminFilterData.value : '';

        const todayStr = new Date().toISOString().split('T')[0];
        const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        const currentMonth = todayStr.substring(0, 7); // YYYY-MM

        const filtered = (aprState.aprs || []).filter(apr => {
            if (searchText) {
                const matchAtiv = (apr.atividade || '').toLowerCase().includes(searchText);
                const matchArea = (apr.area || '').toLowerCase().includes(searchText);
                const matchLider = (apr.liderNome || '').toLowerCase().includes(searchText);
                const matchResp = (apr.criadoPorNome || '').toLowerCase().includes(searchText);
                if (!matchAtiv && !matchArea && !matchLider && !matchResp) return false;
            }

            // Filtro de Área
            if (filterArea && filterArea !== 'todas' && filterArea !== '' && apr.area !== filterArea) {
                return false;
            }

            // Filtro de Dever de Recusa
            if (filterRecusa && filterRecusa !== 'todos' && filterRecusa !== '') {
                if (filterRecusa === 'sim' && apr.direitoRecusaAplicavel !== 'Sim') return false;
                if (filterRecusa === 'nao' && apr.direitoRecusaAplicavel === 'Sim') return false;
            }

            // Filtro de Período
            if (filterPeriodo && filterPeriodo !== 'todas' && filterPeriodo !== '') {
                if (filterPeriodo === 'hoje' && apr.data !== todayStr) return false;
                if (filterPeriodo === '7dias' && (!apr.data || apr.data < sevenDaysAgo)) return false;
                if (filterPeriodo === 'mes' && (!apr.data || !apr.data.startsWith(currentMonth))) return false;
            }

            return true;
        });

        if (adminFilteredCount) {
            adminFilteredCount.textContent = `${filtered.length} de ${aprState.aprs.length} APRs`;
        }

        if (filtered.length === 0) {
            adminAprsList.innerHTML = `
                <div class="empty-admin-state">
                    <i class="fa-solid fa-folder-open"></i>
                    <p>Nenhuma APR encontrada com os filtros selecionados.</p>
                </div>
            `;
            return;
        }

        adminAprsList.innerHTML = '';
        filtered.forEach(apr => {
            const row = document.createElement('div');
            row.className = 'admin-apr-row';
            const isRecusa = apr.direitoRecusaAplicavel === 'Sim';

            row.innerHTML = `
                <div class="admin-apr-main">
                    <div class="admin-apr-title-row">
                        <span class="admin-apr-title">${escapeHtml(apr.atividade || 'Atividade sem título')}</span>
                        ${isRecusa ? '<span class="badge-recusa-alert"><i class="fa-solid fa-triangle-exclamation"></i> Recusa Aplicada</span>' : ''}
                    </div>
                    <div class="admin-apr-meta">
                        <span><i class="fa-solid fa-calendar"></i> ${apr.data ? formatDateBR(apr.data) : '-'}</span>
                        <span><i class="fa-solid fa-clock"></i> ${apr.hora || '-'}</span>
                        <span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(apr.area || 'Sem área')}</span>
                        <span><i class="fa-solid fa-user"></i> ${escapeHtml(apr.criadoPorNome || apr.liderNome || 'Executante')}</span>
                        <span><i class="fa-solid fa-list-ol"></i> ${(apr.steps || []).length} passos</span>
                        <span><i class="fa-solid fa-users"></i> ${(apr.members || []).length} participantes</span>
                    </div>
                </div>
                <div class="admin-apr-actions">
                    <button type="button" class="btn btn-primary btn-sm btn-admin-view-apr" title="Visualizar Ficha Oficial A4">
                        <i class="fa-solid fa-eye"></i> <span>Ver A4</span>
                    </button>
                    <button type="button" class="btn btn-outline btn-sm btn-admin-pdf-apr" title="Baixar PDF Oficial">
                        <i class="fa-solid fa-file-pdf"></i>
                    </button>
                    <button type="button" class="btn btn-danger-outline btn-sm btn-admin-del-apr" title="Excluir APR">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;

            // Ver A4
            row.querySelector('.btn-admin-view-apr').addEventListener('click', () => {
                aprState.activeId = apr.id;
                renderAprSelect();
                loadActiveAprData();
                switchTab('tab-visualizar');
            });

            // Baixar PDF
            row.querySelector('.btn-admin-pdf-apr').addEventListener('click', () => {
                aprState.activeId = apr.id;
                renderAprSelect();
                loadActiveAprData();
                switchTab('tab-visualizar');
                setTimeout(() => generatePdfDownload(), 300);
            });

            // Excluir
            const btnDel = row.querySelector('.btn-admin-del-apr');
            if (btnDel) {
                // Somente admin pode excluir - esconde para gestor/analista
                if (currentUser.role !== 'admin') {
                    btnDel.classList.add('hidden');
                } else {
                    btnDel.addEventListener('click', async () => {
                        if (confirm(`Deseja realmente excluir a APR "${apr.atividade}" do sistema?`)) {
                            const ok = await deleteAprFromFirestore(apr.id);
                            if (ok) {
                                aprState.aprs = aprState.aprs.filter(a => a.id !== apr.id);
                                if (aprState.activeId === apr.id) {
                                    aprState.activeId = aprState.aprs.length > 0 ? aprState.aprs[0].id : null;
                                    loadActiveAprData();
                                }
                                renderAdminDashboard();
                                showToastMessage('APR excluída com sucesso.');
                            }
                        }
                    });
                }
            }

            adminAprsList.appendChild(row);
        });
    }

    function exportAllAprsJson() {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(aprState.aprs, null, 2));
        const dlAnchorElem = document.createElement('a');
        dlAnchorElem.setAttribute("href", dataStr);
        const dateStr = new Date().toISOString().split('T')[0].replace(/-/g, '');
        dlAnchorElem.setAttribute("download", `APRs_Vetria_Backup_${dateStr}.json`);
        dlAnchorElem.click();
        showToastMessage('Backup JSON de todas as APRs exportado!');
    }

    // --- MÓDULO DE GESTÃO DE USUÁRIOS (Admin Only) ---
    async function loadAndRenderUsers() {
        if (currentUser.role !== 'admin') return;
        if (!usersListTable) return;

        try {
            usersListTable.innerHTML = `
                <div class="login-loading">
                    <i class="fa-solid fa-spinner fa-spin"></i> Carregando lista de usuários...
                </div>`;

            const snapshot = await db.collection('users').orderBy('criadoEm', 'desc').get();
            const users = [];
            snapshot.forEach(doc => users.push(doc.data()));

            if (usersCountLabel) {
                usersCountLabel.textContent = `${users.length} usuários cadastrados`;
            }

            if (users.length === 0) {
                usersListTable.innerHTML = `
                    <div class="empty-admin-state">
                        <i class="fa-solid fa-users"></i>
                        <p>Nenhum usuário cadastrado ainda.</p>
                    </div>`;
                return;
            }

            usersListTable.innerHTML = '';
            users.forEach(u => {
                const roleLabels = {
                    admin: '<span class="badge-admin-role"><i class="fa-solid fa-user-shield"></i> Admin</span>',
                    gestor: '<span class="badge-gestor-role"><i class="fa-solid fa-user-tie"></i> Gestor</span>',
                    analista: '<span class="badge-analista-role"><i class="fa-solid fa-user-pen"></i> Analista</span>',
                    executante: '<span class="badge-executante-role"><i class="fa-solid fa-user-gear"></i> Executante</span>'
                };
                const statusBadge = u.ativo !== false
                    ? '<span class="badge-status-ativo"><i class="fa-solid fa-circle-check"></i> Ativo</span>'
                    : '<span class="badge-status-inativo"><i class="fa-solid fa-circle-xmark"></i> Inativo</span>';

                const isSelf = u.uid === currentUser.uid;

                const row = document.createElement('div');
                row.className = 'admin-apr-row user-row';
                const isInativo = u.ativo === false;
                const toggleLabel = isInativo ? 'Ativar' : 'Desativar';
                const toggleIcon = isInativo ? 'fa-circle-check' : 'fa-circle-xmark';
                const toggleClass = isInativo ? 'btn-success-outline' : 'btn-warning-outline';
                row.innerHTML = `
                    <div class="admin-apr-main">
                        <div class="admin-apr-title-row">
                            <span class="admin-apr-title">${escapeHtml(u.nome || 'Sem nome')}</span>
                            ${roleLabels[u.role] || roleLabels.executante}
                            ${statusBadge}
                            ${isSelf ? '<span class="badge-apr-active"><i class="fa-solid fa-star"></i> Você</span>' : ''}
                        </div>
                        <div class="admin-apr-meta">
                            <span><i class="fa-solid fa-envelope"></i> ${escapeHtml(u.email || '')}</span>
                            <span><i class="fa-solid fa-fingerprint"></i> ${(u.uid || '').substring(0, 8)}...</span>
                        </div>
                    </div>
                    <div class="admin-apr-actions">
                        <button type="button" class="btn btn-outline btn-sm btn-edit-user" title="Editar">
                            <i class="fa-solid fa-pen-to-square"></i> <span>Editar</span>
                        </button>
                        ${!isSelf ? `<button type="button" class="btn ${toggleClass} btn-sm btn-toggle-user" title="${toggleLabel}">
                            <i class="fa-solid ${toggleIcon}"></i> <span>${toggleLabel}</span>
                        </button>` : ''}
                        ${!isSelf ? `<button type="button" class="btn btn-danger-outline btn-sm btn-del-user" title="Excluir">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>` : ''}
                    </div>
                `;

                // Editar
                const btnEdit = row.querySelector('.btn-edit-user');
                if (btnEdit) {
                    btnEdit.addEventListener('click', () => openUserModal('edit', u));
                }

                // Desativar / Reativar
                const btnToggleUser = row.querySelector('.btn-toggle-user');
                if (btnToggleUser && !isSelf) {
                    btnToggleUser.addEventListener('click', () => {
                        const action = u.ativo === false ? 'ativar' : 'desativar';
                        if (confirm(`Deseja realmente ${action} o usuário "${u.nome}" (${u.email})?`)) {
                            toggleUserActive(u.uid, !(u.ativo === false));
                        }
                    });
                }

                // Excluir (não pode excluir a si mesmo)
                const btnDelUser = row.querySelector('.btn-del-user');
                if (btnDelUser && !isSelf) {
                    btnDelUser.addEventListener('click', () => {
                        if (confirm(`Deseja realmente excluir o usuário "${u.nome}" (${u.email})?`)) {
                            deleteUserFromSystem(u.uid);
                        }
                    });
                }

                usersListTable.appendChild(row);
            });
        } catch (error) {
            console.error('Erro ao carregar usuários:', error);
            usersListTable.innerHTML = `
                <div class="empty-admin-state">
                    <i class="fa-solid fa-circle-exclamation"></i>
                    <p>Erro ao carregar usuários. Verifique suas permissões.</p>
                </div>`;
        }
    }

    function openUserModal(mode, userData) {
        editingUserId = null;

        if (userNome) userNome.value = '';
        if (userEmail) userEmail.value = '';
        if (userPassword) userPassword.value = '';
        if (userRole) userRole.value = 'executante';
        if (userModalError) userModalError.classList.add('hidden');
        if (userModalLoading) userModalLoading.classList.add('hidden');

        if (mode === 'edit' && userData) {
            editingUserId = userData.uid;
            if (modalUserTitle) modalUserTitle.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Editar Usuário';
            if (userNome) userNome.value = userData.nome || '';
            if (userEmail) {
                userEmail.value = userData.email || '';
                userEmail.disabled = true; // Não permite alterar email
            }
            if (userPasswordGroup) userPasswordGroup.classList.add('hidden'); // Não exibe senha ao editar
            if (userRole) userRole.value = userData.role || 'executante';
        } else {
            if (modalUserTitle) modalUserTitle.innerHTML = '<i class="fa-solid fa-user-plus"></i> Novo Usuário';
            if (userEmail) userEmail.disabled = false;
            if (userPasswordGroup) userPasswordGroup.classList.remove('hidden');
        }

        if (modalUser) modalUser.classList.remove('hidden');
    }

    function closeUserModal() {
        if (modalUser) modalUser.classList.add('hidden');
        editingUserId = null;
        if (userEmail) userEmail.disabled = false;
        if (userPasswordGroup) userPasswordGroup.classList.remove('hidden');
    }

    async function handleSaveUser() {
        const nome = userNome ? userNome.value.trim() : '';
        const email = userEmail ? userEmail.value.trim() : '';
        const password = userPassword ? userPassword.value : '';
        const role = userRole ? userRole.value : 'executante';

        if (!nome) {
            showUserModalError('Nome é obrigatório.');
            return;
        }

        if (userModalError) userModalError.classList.add('hidden');
        if (userModalLoading) userModalLoading.classList.remove('hidden');
        if (btnSaveUser) btnSaveUser.disabled = true;

        try {
            if (editingUserId) {
                // Edição direta no Firestore (regras de segurança exigem isAdmin() && isActive())
                await db.collection('users').doc(editingUserId).update({
                    nome: nome,
                    role: role,
                    atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
                });
                showToastMessage('Usuário atualizado com sucesso!');
            } else {
                // Criação — valida campos extras
                if (!email) {
                    showUserModalError('E-mail é obrigatório.');
                    return;
                }
                if (!password || password.length < 10) {
                    showUserModalError('Senha deve ter no mínimo 10 caracteres.');
                    return;
                }

                // Cria o usuário no Firebase Auth via instância secundária para não deslogar o admin.
                // A conta fica inerte até o admin criar o perfil no Firestore abaixo.
                const firebaseConfig = firebase.app().options;
                const secondaryAppName = 'SecondaryApp_' + Date.now();
                const secondaryApp = firebase.initializeApp(firebaseConfig, secondaryAppName);

                try {
                    const cred = await secondaryApp.auth().createUserWithEmailAndPassword(email, password);
                    const newUid = cred.user.uid;

                    // Cria o documento de perfil — sem isso o usuário não consegue entrar no sistema
                    await db.collection('users').doc(newUid).set({
                        uid: newUid,
                        email: email.trim().toLowerCase(),
                        nome: nome,
                        role: role,
                        ativo: true,
                        criadoPor: currentUser.uid,
                        criadoEm: firebase.firestore.FieldValue.serverTimestamp(),
                        atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
                    });

                    showToastMessage('Usuário criado com sucesso!');
                } finally {
                    // Sempre destrói a instância secundária para liberar memória
                    await secondaryApp.delete();
                }
            }

            closeUserModal();
            loadAndRenderUsers();
        } catch (error) {
            console.error('Erro ao salvar usuário:', error);
            let msg = 'Erro ao salvar usuário.';
            if (error.code === 'auth/email-already-in-use') {
                msg = 'Este e-mail já está cadastrado no sistema.';
            } else if (error.code === 'auth/invalid-email') {
                msg = 'E-mail inválido.';
            } else if (error.message) {
                msg = error.message;
            }
            showUserModalError(msg);
        } finally {
            if (userModalLoading) userModalLoading.classList.add('hidden');
            if (btnSaveUser) btnSaveUser.disabled = false;
        }
    }

    async function deleteUserFromSystem(uid) {
        try {
            // Remove o perfil e a sessão do Firestore.
            // A conta no Firebase Auth permanece inerte: sem perfil no Firestore,
            // o onAuthStateChanged bloqueia o acesso imediatamente no login.
            await db.collection('users').doc(uid).delete();
            await db.collection('sessions').doc(uid).delete().catch(() => {});
            showToastMessage('Usuário excluído do sistema com sucesso.');
            loadAndRenderUsers();
        } catch (error) {
            console.error('Erro ao excluir usuário:', error);
            showToastMessage('Erro ao excluir usuário: ' + (error.message || 'Erro desconhecido.'), 'danger');
        }
    }

    async function toggleUserActive(uid, novoStatus) {
        const acao = novoStatus ? 'ativar' : 'desativar';
        try {
            // Atualiza o campo ativo no Firestore.
            // As regras isActive() do Firestore bloqueiam todas as operações do usuário inativado.
            await db.collection('users').doc(uid).update({
                ativo: novoStatus,
                atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
            });
            showToastMessage(`Usuário ${novoStatus ? 'ativado' : 'desativado'} com sucesso.`);
            loadAndRenderUsers();
        } catch (error) {
            console.error(`Erro ao ${acao} usuário:`, error);
            showToastMessage(`Erro ao ${acao} usuário: ` + (error.message || 'Erro desconhecido.'), 'danger');
        }
    }


    function showUserModalError(msg) {
        if (userModalErrorText) userModalErrorText.textContent = msg;
        if (userModalError) userModalError.classList.remove('hidden');
        if (userModalLoading) userModalLoading.classList.add('hidden');
        if (btnSaveUser) btnSaveUser.disabled = false;
    }

    // =========================================================================
    // --- MÓDULO DE CATÁLOGOS & CONFIGURAÇÕES (Perfil Analista & Admin) ---
    // =========================================================================

    function setupCatalogModule() {
        // Subtab Navigation
        catalogoTabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const paneId = btn.getAttribute('data-pane');
                catalogoTabBtns.forEach(b => b.classList.remove('active'));
                catalogoPanes.forEach(p => p.classList.remove('active'));

                btn.classList.add('active');
                const targetPane = document.getElementById(paneId);
                if (targetPane) targetPane.classList.add('active');
            });
        });

        // Botões de Novo Item
        if (btnCatNewPasso) btnCatNewPasso.addEventListener('click', () => openCatalogItemModal('passos'));
        if (btnCatNewRisco) btnCatNewRisco.addEventListener('click', () => openCatalogItemModal('riscos'));
        if (btnCatNewArea) btnCatNewArea.addEventListener('click', () => openCatalogItemModal('areas'));
        if (btnCatNewEpi) btnCatNewEpi.addEventListener('click', () => openCatalogItemModal('epis'));
        if (btnCatNewPt) btnCatNewPt.addEventListener('click', () => openCatalogItemModal('pt'));

        // Modal Catalog Handlers
        if (btnCloseCatModal) btnCloseCatModal.addEventListener('click', closeCatalogItemModal);
        if (btnCancelCatModal) btnCancelCatModal.addEventListener('click', closeCatalogItemModal);
        if (btnSaveCatItem) btnSaveCatItem.addEventListener('click', saveCatalogItem);

        // Icon Preview Handler
        if (modalCatIcone) {
            modalCatIcone.addEventListener('input', (e) => {
                const icone = e.target.value.trim() || 'fa-solid fa-shield';
                if (modalCatIconePreview) {
                    modalCatIconePreview.innerHTML = `<i class="${icone}"></i>`;
                }
            });
        }

        // Search inputs no catálogo
        if (catSearchPassos) catSearchPassos.addEventListener('input', renderCatalogPassos);
        if (catSearchRiscos) catSearchRiscos.addEventListener('input', renderCatalogRiscos);
        if (catFilterCatRiscos) catFilterCatRiscos.addEventListener('change', renderCatalogRiscos);
        if (catSearchAreas) catSearchAreas.addEventListener('input', renderCatalogAreas);
        if (catSearchEpis) catSearchEpis.addEventListener('input', renderCatalogEpis);
        if (catFilterTipoEpis) catFilterTipoEpis.addEventListener('change', renderCatalogEpis);
        if (catSearchPt) catSearchPt.addEventListener('input', renderCatalogPt);
        if (catSearchAuditoria) catSearchAuditoria.addEventListener('input', renderCatalogAuditoria);
        if (btnRefreshAuditoria) btnRefreshAuditoria.addEventListener('click', loadAuditLogsFromFirestore);

        // Seed / Sincronizar Padrões
        if (btnSeedCatalog) {
            btnSeedCatalog.addEventListener('click', async () => {
                if (confirm('Deseja semear/sincronizar os itens padrão de fábrica para o banco de dados?')) {
                    await seedDefaultCatalogs();
                }
            });
        }

        // Step Library (Tab 4 executante)
        if (btnOpenStepLibrary) {
            btnOpenStepLibrary.addEventListener('click', openStepLibraryModal);
        }
        if (btnCloseStepLib) btnCloseStepLib.addEventListener('click', closeStepLibraryModal);
        if (btnCancelStepLib) btnCancelStepLib.addEventListener('click', closeStepLibraryModal);
        if (stepLibSearch) stepLibSearch.addEventListener('input', renderStepLibraryModal);
    }

    async function loadAllCatalogsFromFirestore() {
        try {
            // 1. Passos
            const passosSnap = await db.collection('catalogo_passos').orderBy('ordem', 'asc').get();
            if (!passosSnap.empty) {
                catalogState.passos = [];
                passosSnap.forEach(d => catalogState.passos.push({ ...d.data(), id: d.id }));
            }

            // 2. Riscos
            const riscosSnap = await db.collection('catalogo_riscos').orderBy('ordem', 'asc').get();
            if (!riscosSnap.empty) {
                catalogState.riscos = [];
                riscosSnap.forEach(d => catalogState.riscos.push({ ...d.data(), id: d.id }));
                RISK_CATALOG = catalogState.riscos.filter(r => r.ativo !== false);
            }

            // 3. Áreas
            const areasSnap = await db.collection('catalogo_areas_restritas').orderBy('ordem', 'asc').get();
            if (!areasSnap.empty) {
                catalogState.areas = [];
                areasSnap.forEach(d => catalogState.areas.push({ ...d.data(), id: d.id }));
            }

            // 4. EPIs
            const episSnap = await db.collection('catalogo_epis').orderBy('ordem', 'asc').get();
            if (!episSnap.empty) {
                catalogState.epis = [];
                episSnap.forEach(d => catalogState.epis.push({ ...d.data(), id: d.id }));
            }

            // 5. PT
            const ptSnap = await db.collection('catalogo_pt').orderBy('ordem', 'asc').get();
            if (!ptSnap.empty) {
                catalogState.pt = [];
                ptSnap.forEach(d => catalogState.pt.push({ ...d.data(), id: d.id }));
            }

            // 6. Auditoria
            await loadAuditLogsFromFirestore();

            // Renderiza formulário dinâmico
            renderDynamicFormCatalogs();

        } catch (error) {
            console.warn('Usando catálogo local de fallback (Firestore indisponível ou permissões):', error);
            renderDynamicFormCatalogs();
        }
    }

    async function loadAuditLogsFromFirestore() {
        try {
            const auditSnap = await db.collection('catalogo_auditoria')
                .orderBy('timestamp', 'desc')
                .limit(50)
                .get();

            catalogState.auditoria = [];
            auditSnap.forEach(d => catalogState.auditoria.push({ ...d.data(), id: d.id }));
            renderCatalogAuditoria();
        } catch (e) {
            console.warn('Erro ao carregar auditoria:', e);
        }
    }

    function renderDynamicFormCatalogs() {
        renderDynamicAreas();
        renderDynamicPt();
        renderDynamicEpis();
        renderRiskCatalog();
    }

    function renderDynamicAreas() {
        const container = document.getElementById('container-areas-restritas');
        if (!container) return;

        const activeAreas = catalogState.areas.filter(a => a.ativo !== false);
        const apr = getActiveApr();
        const selectedAreas = apr && Array.isArray(apr.areasRestritas) ? apr.areasRestritas : [];

        let html = activeAreas.map(a => {
            const isChecked = selectedAreas.includes(a.nome);
            const icon = a.icone || 'fa-solid fa-location-dot';
            return `
                <label class="check-box">
                    <input type="checkbox" name="area_restrita" value="${escapeHtml(a.nome)}" ${isChecked ? 'checked' : ''}>
                    <div class="check-content">
                        <i class="${icon}"></i>
                        <span>${escapeHtml(a.nome)}</span>
                    </div>
                </label>
            `;
        }).join('');

        // Outros
        const isOutrosChecked = selectedAreas.includes('Outros');
        html += `
            <label class="check-box">
                <input type="checkbox" name="area_restrita" value="Outros" ${isOutrosChecked ? 'checked' : ''}>
                <div class="check-content">
                    <i class="fa-solid fa-ellipsis"></i>
                    <span>Outros (Especifique)</span>
                </div>
            </label>
            <input type="text" id="area-restrita-outros" class="form-control mt-2 ${isOutrosChecked ? '' : 'hidden'}" value="${escapeHtml(apr ? apr.areaRestritaOutros || '' : '')}" placeholder="Especifique a outra área classificada / restrita...">
        `;

        container.innerHTML = html;

        // Re-attach listeners
        container.querySelectorAll('input[name="area_restrita"]').forEach(chk => {
            chk.addEventListener('change', () => {
                toggleAreaOutros();
                saveCurrentFormToState();
            });
        });
        const inpOutros = document.getElementById('area-restrita-outros');
        if (inpOutros) {
            inpOutros.addEventListener('change', () => saveCurrentFormToState());
        }
    }

    function renderDynamicPt() {
        const container = document.getElementById('container-pt-items');
        if (!container) return;

        const activePt = catalogState.pt.filter(p => p.ativo !== false);
        const apr = getActiveApr();
        const selectedPt = apr && Array.isArray(apr.ptReq) ? apr.ptReq : [];

        let html = activePt.map(p => {
            const isChecked = selectedPt.includes(p.nome);
            const icon = p.icone || 'fa-solid fa-file-shield';
            return `
                <label class="check-box">
                    <input type="checkbox" name="pt_req" value="${escapeHtml(p.nome)}" ${isChecked ? 'checked' : ''}>
                    <div class="check-content">
                        <i class="${icon}"></i>
                        <span>${escapeHtml(p.nome)}</span>
                    </div>
                </label>
            `;
        }).join('');

        const isOutrosChecked = selectedPt.includes('Outros');
        html += `
            <label class="check-box">
                <input type="checkbox" name="pt_req" value="Outros" ${isOutrosChecked ? 'checked' : ''}>
                <div class="check-content">
                    <i class="fa-solid fa-ellipsis"></i>
                    <span>Outros (Especifique)</span>
                </div>
            </label>
        `;

        container.innerHTML = html;

        container.querySelectorAll('input[name="pt_req"]').forEach(chk => {
            chk.addEventListener('change', () => saveCurrentFormToState());
        });
    }

    function renderDynamicEpis() {
        const containerEpi = document.getElementById('container-epis-items');
        const containerEpc = document.getElementById('container-epcs-items');

        const activeEpis = catalogState.epis.filter(e => (e.tipo === 'EPI' || !e.tipo) && e.ativo !== false);
        const activeEpcs = catalogState.epis.filter(e => e.tipo === 'EPC' && e.ativo !== false);

        const apr = getActiveApr();
        const selectedEpis = apr && Array.isArray(apr.episSel) ? apr.episSel : [];
        const selectedEpcs = apr && Array.isArray(apr.epcsSel) ? apr.epcsSel : [];

        if (containerEpi) {
            containerEpi.innerHTML = activeEpis.map(e => {
                const isChecked = selectedEpis.includes(e.nome) || (apr && !apr.episSel && e.obrigatorioPadrao);
                const icon = e.icone || 'fa-solid fa-vest';
                return `
                    <label class="epi-card">
                        <input type="checkbox" name="epis_sel" value="${escapeHtml(e.nome)}" ${isChecked ? 'checked' : ''}>
                        <div class="epi-inner">
                            <i class="${icon}"></i>
                            <span>${escapeHtml(e.nome)}</span>
                        </div>
                    </label>
                `;
            }).join('');

            containerEpi.querySelectorAll('input[name="epis_sel"]').forEach(chk => {
                chk.addEventListener('change', () => saveCurrentFormToState());
            });
        }

        if (containerEpc) {
            containerEpc.innerHTML = activeEpcs.map(e => {
                const isChecked = selectedEpcs.includes(e.nome) || selectedEpis.includes(e.nome);
                const icon = e.icone || 'fa-solid fa-shield-cat';
                return `
                    <label class="epi-card">
                        <input type="checkbox" name="epcs_sel" value="${escapeHtml(e.nome)}" ${isChecked ? 'checked' : ''}>
                        <div class="epi-inner">
                            <i class="${icon}"></i>
                            <span>${escapeHtml(e.nome)}</span>
                        </div>
                    </label>
                `;
            }).join('');

            containerEpc.querySelectorAll('input[name="epcs_sel"]').forEach(chk => {
                chk.addEventListener('change', () => saveCurrentFormToState());
            });
        }
    }

    // --- PAINEL GESTÃO DO CATÁLOGO (ANALISTA) ---
    function renderCatalogDashboard() {
        renderCatalogPassos();
        renderCatalogRiscos();
        renderCatalogAreas();
        renderCatalogEpis();
        renderCatalogPt();
        renderCatalogLayout();
        renderCatalogAuditoria();

        // Atualiza contadores
        const bPassos = document.getElementById('cat-badge-count-passos');
        const bRiscos = document.getElementById('cat-badge-count-riscos');
        const bAreas = document.getElementById('cat-badge-count-areas');
        const bEpis = document.getElementById('cat-badge-count-epis');
        const bPt = document.getElementById('cat-badge-count-pt');
        const bAudit = document.getElementById('cat-badge-count-auditoria');

        if (bPassos) bPassos.textContent = (catalogState.passos || []).length;
        if (bRiscos) bRiscos.textContent = (catalogState.riscos || []).length;
        if (bAreas) bAreas.textContent = (catalogState.areas || []).length;
        if (bEpis) bEpis.textContent = (catalogState.epis || []).length;
        if (bPt) bPt.textContent = (catalogState.pt || []).length;
        if (bAudit) bAudit.textContent = (catalogState.auditoria || []).length;
    }

    function renderCatalogPassos() {
        const container = document.getElementById('cat-list-passos');
        if (!container) return;

        const filter = catSearchPassos ? catSearchPassos.value.trim().toLowerCase() : '';
        const list = (catalogState.passos || []).filter(p => !filter || p.passo.toLowerCase().includes(filter) || (p.recursos && p.recursos.toLowerCase().includes(filter)));

        if (list.length === 0) {
            container.innerHTML = '<div class="catalogo-empty-state"><i class="fa-solid fa-list-check"></i><p>Nenhum passo padrão cadastrado.</p></div>';
            return;
        }

        container.innerHTML = list.map((item, index) => `
            <div class="catalogo-item-card ${item.ativo === false ? 'is-inactive' : ''}">
                <div class="catalogo-order-btns">
                    <button type="button" class="btn-order-arrow btn-order-up" data-type="passos" data-id="${item.id}" ${index === 0 ? 'disabled' : ''}><i class="fa-solid fa-chevron-up"></i></button>
                    <button type="button" class="btn-order-arrow btn-order-down" data-type="passos" data-id="${item.id}" ${index === list.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-chevron-down"></i></button>
                </div>
                <div class="catalogo-item-info">
                    <div class="catalogo-item-title-row">
                        <span class="catalogo-item-title">${escapeHtml(item.passo)}</span>
                        ${item.ativo === false ? '<span class="badge-status-inativo">Inativo</span>' : '<span class="badge-status-ativo">Ativo</span>'}
                    </div>
                    ${item.recursos ? `<div class="catalogo-item-desc"><i class="fa-solid fa-wrench"></i> <strong>Recursos:</strong> ${escapeHtml(item.recursos)}</div>` : ''}
                </div>
                <div class="catalogo-item-actions">
                    <button type="button" class="btn btn-outline btn-sm btn-edit-cat" data-type="passos" data-id="${item.id}"><i class="fa-solid fa-pen"></i> Editar</button>
                    <button type="button" class="btn btn-sm ${item.ativo === false ? 'btn-outline-success' : 'btn-danger-outline'} btn-toggle-cat" data-type="passos" data-id="${item.id}" data-status="${item.ativo !== false}">
                        ${item.ativo === false ? '<i class="fa-solid fa-check"></i> Ativar' : '<i class="fa-solid fa-ban"></i> Desativar'}
                    </button>
                </div>
            </div>
        `).join('');

        attachCatalogItemListeners(container, 'passos');
    }

    function renderCatalogRiscos() {
        const container = document.getElementById('cat-list-riscos');
        if (!container) return;

        const filter = catSearchRiscos ? catSearchRiscos.value.trim().toLowerCase() : '';
        const catFilter = catFilterCatRiscos ? catFilterCatRiscos.value : 'todos';

        const list = (catalogState.riscos || []).filter(r => {
            const matchCat = catFilter === 'todos' || r.categoria === catFilter;
            const matchSearch = !filter || 
                r.risco.toLowerCase().includes(filter) ||
                (r.efeito && r.efeito.toLowerCase().includes(filter)) ||
                (r.controles && r.controles.toLowerCase().includes(filter));
            return matchCat && matchSearch;
        });

        if (list.length === 0) {
            container.innerHTML = '<div class="catalogo-empty-state"><i class="fa-solid fa-triangle-exclamation"></i><p>Nenhum risco encontrado.</p></div>';
            return;
        }

        container.innerHTML = list.map((item, index) => `
            <div class="catalogo-item-card ${item.ativo === false ? 'is-inactive' : ''}">
                <div class="catalogo-order-btns">
                    <button type="button" class="btn-order-arrow btn-order-up" data-type="riscos" data-id="${item.id}" ${index === 0 ? 'disabled' : ''}><i class="fa-solid fa-chevron-up"></i></button>
                    <button type="button" class="btn-order-arrow btn-order-down" data-type="riscos" data-id="${item.id}" ${index === list.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-chevron-down"></i></button>
                </div>
                <div class="catalogo-item-info">
                    <div class="catalogo-item-title-row">
                        <i class="${item.icone || 'fa-solid fa-triangle-exclamation'}" style="color: #0d9488; font-size: 15px;"></i>
                        <span class="catalogo-item-title">${escapeHtml(item.risco)}</span>
                        <span class="badge-executante-role">${escapeHtml(item.catNome || item.categoria || 'Geral')}</span>
                        ${item.ativo === false ? '<span class="badge-status-inativo">Inativo</span>' : '<span class="badge-status-ativo">Ativo</span>'}
                    </div>
                    <div class="catalogo-item-desc" style="color: #b91c1c;">
                        <strong>Efeito Vinculado:</strong> ${escapeHtml(item.efeito || '-')}
                    </div>
                    <div class="catalogo-item-desc" style="color: #15803d;">
                        <strong>Medidas de Controle Vinculadas:</strong> ${escapeHtml(item.controles || '-')}
                    </div>
                </div>
                <div class="catalogo-item-actions">
                    <button type="button" class="btn btn-outline btn-sm btn-edit-cat" data-type="riscos" data-id="${item.id}"><i class="fa-solid fa-pen"></i> Editar</button>
                    <button type="button" class="btn btn-sm ${item.ativo === false ? 'btn-outline-success' : 'btn-danger-outline'} btn-toggle-cat" data-type="riscos" data-id="${item.id}" data-status="${item.ativo !== false}">
                        ${item.ativo === false ? '<i class="fa-solid fa-check"></i> Ativar' : '<i class="fa-solid fa-ban"></i> Desativar'}
                    </button>
                </div>
            </div>
        `).join('');

        attachCatalogItemListeners(container, 'riscos');
    }

    function renderCatalogAreas() {
        const container = document.getElementById('cat-list-areas');
        if (!container) return;

        const filter = catSearchAreas ? catSearchAreas.value.trim().toLowerCase() : '';
        const list = (catalogState.areas || []).filter(a => !filter || a.nome.toLowerCase().includes(filter));

        if (list.length === 0) {
            container.innerHTML = '<div class="catalogo-empty-state"><i class="fa-solid fa-building-shield"></i><p>Nenhuma área classificada cadastrada.</p></div>';
            return;
        }

        container.innerHTML = list.map((item, index) => `
            <div class="catalogo-item-card ${item.ativo === false ? 'is-inactive' : ''}">
                <div class="catalogo-order-btns">
                    <button type="button" class="btn-order-arrow btn-order-up" data-type="areas" data-id="${item.id}" ${index === 0 ? 'disabled' : ''}><i class="fa-solid fa-chevron-up"></i></button>
                    <button type="button" class="btn-order-arrow btn-order-down" data-type="areas" data-id="${item.id}" ${index === list.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-chevron-down"></i></button>
                </div>
                <div class="catalogo-item-info">
                    <div class="catalogo-item-title-row">
                        <i class="${item.icone || 'fa-solid fa-location-dot'}" style="color: #0d9488;"></i>
                        <span class="catalogo-item-title">${escapeHtml(item.nome)}</span>
                        ${item.ativo === false ? '<span class="badge-status-inativo">Inativo</span>' : '<span class="badge-status-ativo">Ativo</span>'}
                    </div>
                </div>
                <div class="catalogo-item-actions">
                    <button type="button" class="btn btn-outline btn-sm btn-edit-cat" data-type="areas" data-id="${item.id}"><i class="fa-solid fa-pen"></i> Editar</button>
                    <button type="button" class="btn btn-sm ${item.ativo === false ? 'btn-outline-success' : 'btn-danger-outline'} btn-toggle-cat" data-type="areas" data-id="${item.id}" data-status="${item.ativo !== false}">
                        ${item.ativo === false ? '<i class="fa-solid fa-check"></i> Ativar' : '<i class="fa-solid fa-ban"></i> Desativar'}
                    </button>
                </div>
            </div>
        `).join('');

        attachCatalogItemListeners(container, 'areas');
    }

    function renderCatalogEpis() {
        const container = document.getElementById('cat-list-epis');
        if (!container) return;

        const filter = catSearchEpis ? catSearchEpis.value.trim().toLowerCase() : '';
        const tipoFilter = catFilterTipoEpis ? catFilterTipoEpis.value : 'todos';

        const list = (catalogState.epis || []).filter(e => {
            const matchTipo = tipoFilter === 'todos' || (e.tipo || 'EPI') === tipoFilter;
            const matchSearch = !filter || e.nome.toLowerCase().includes(filter);
            return matchTipo && matchSearch;
        });

        if (list.length === 0) {
            container.innerHTML = '<div class="catalogo-empty-state"><i class="fa-solid fa-vest-patches"></i><p>Nenhum EPI ou EPC encontrado.</p></div>';
            return;
        }

        container.innerHTML = list.map((item, index) => `
            <div class="catalogo-item-card ${item.ativo === false ? 'is-inactive' : ''}">
                <div class="catalogo-order-btns">
                    <button type="button" class="btn-order-arrow btn-order-up" data-type="epis" data-id="${item.id}" ${index === 0 ? 'disabled' : ''}><i class="fa-solid fa-chevron-up"></i></button>
                    <button type="button" class="btn-order-arrow btn-order-down" data-type="epis" data-id="${item.id}" ${index === list.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-chevron-down"></i></button>
                </div>
                <div class="catalogo-item-info">
                    <div class="catalogo-item-title-row">
                        <i class="${item.icone || 'fa-solid fa-shield'}" style="color: #0d9488;"></i>
                        <span class="catalogo-item-title">${escapeHtml(item.nome)}</span>
                        <span class="badge-executante-role">${item.tipo || 'EPI'}</span>
                        ${item.obrigatorioPadrao ? '<span class="badge-admin-role">Padrão Inicial</span>' : ''}
                        ${item.ativo === false ? '<span class="badge-status-inativo">Inativo</span>' : '<span class="badge-status-ativo">Ativo</span>'}
                    </div>
                </div>
                <div class="catalogo-item-actions">
                    <button type="button" class="btn btn-outline btn-sm btn-edit-cat" data-type="epis" data-id="${item.id}"><i class="fa-solid fa-pen"></i> Editar</button>
                    <button type="button" class="btn btn-sm ${item.ativo === false ? 'btn-outline-success' : 'btn-danger-outline'} btn-toggle-cat" data-type="epis" data-id="${item.id}" data-status="${item.ativo !== false}">
                        ${item.ativo === false ? '<i class="fa-solid fa-check"></i> Ativar' : '<i class="fa-solid fa-ban"></i> Desativar'}
                    </button>
                </div>
            </div>
        `).join('');

        attachCatalogItemListeners(container, 'epis');
    }

    function renderCatalogPt() {
        const container = document.getElementById('cat-list-pt');
        if (!container) return;

        const filter = catSearchPt ? catSearchPt.value.trim().toLowerCase() : '';
        const list = (catalogState.pt || []).filter(p => !filter || p.nome.toLowerCase().includes(filter));

        if (list.length === 0) {
            container.innerHTML = '<div class="catalogo-empty-state"><i class="fa-solid fa-file-shield"></i><p>Nenhuma atividade PT cadastrada.</p></div>';
            return;
        }

        container.innerHTML = list.map((item, index) => `
            <div class="catalogo-item-card ${item.ativo === false ? 'is-inactive' : ''}">
                <div class="catalogo-order-btns">
                    <button type="button" class="btn-order-arrow btn-order-up" data-type="pt" data-id="${item.id}" ${index === 0 ? 'disabled' : ''}><i class="fa-solid fa-chevron-up"></i></button>
                    <button type="button" class="btn-order-arrow btn-order-down" data-type="pt" data-id="${item.id}" ${index === list.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-chevron-down"></i></button>
                </div>
                <div class="catalogo-item-info">
                    <div class="catalogo-item-title-row">
                        <i class="${item.icone || 'fa-solid fa-file-shield'}" style="color: #0d9488;"></i>
                        <span class="catalogo-item-title">${escapeHtml(item.nome)}</span>
                        ${item.ativo === false ? '<span class="badge-status-inativo">Inativo</span>' : '<span class="badge-status-ativo">Ativo</span>'}
                    </div>
                </div>
                <div class="catalogo-item-actions">
                    <button type="button" class="btn btn-outline btn-sm btn-edit-cat" data-type="pt" data-id="${item.id}"><i class="fa-solid fa-pen"></i> Editar</button>
                    <button type="button" class="btn btn-sm ${item.ativo === false ? 'btn-outline-success' : 'btn-danger-outline'} btn-toggle-cat" data-type="pt" data-id="${item.id}" data-status="${item.ativo !== false}">
                        ${item.ativo === false ? '<i class="fa-solid fa-check"></i> Ativar' : '<i class="fa-solid fa-ban"></i> Desativar'}
                    </button>
                </div>
            </div>
        `).join('');

        attachCatalogItemListeners(container, 'pt');
    }

    function renderCatalogLayout() {
        const container = document.getElementById('cat-list-layout');
        if (!container) return;

        container.innerHTML = `
            <div class="catalogo-item-card">
                <div class="catalogo-item-info">
                    <span class="catalogo-item-title">Seção: Áreas Classificadas / Restritas</span>
                    <div class="catalogo-item-desc">Exibe o checklist de locais controlados na Aba 1 e no cabeçalho A4.</div>
                </div>
                <span class="badge-status-ativo"><i class="fa-solid fa-check"></i> Obrigatória / Ativa</span>
            </div>
            <div class="catalogo-item-card">
                <div class="catalogo-item-info">
                    <span class="catalogo-item-title">Seção: Permissões de Trabalho (PT)</span>
                    <div class="catalogo-item-desc">Exibe o checklist de atividades de alto risco e PTs na Aba 2 e no cabeçalho A4.</div>
                </div>
                <span class="badge-status-ativo"><i class="fa-solid fa-check"></i> Obrigatória / Ativa</span>
            </div>
            <div class="catalogo-item-card">
                <div class="catalogo-item-info">
                    <span class="catalogo-item-title">Seção: EPIs & EPCs</span>
                    <div class="catalogo-item-desc">Exibe subseções de Proteção Individual e Coletiva com preenchimento em página 1 A4.</div>
                </div>
                <span class="badge-status-ativo"><i class="fa-solid fa-check"></i> Obrigatória / Ativa</span>
            </div>
            <div class="catalogo-item-card">
                <div class="catalogo-item-info">
                    <span class="catalogo-item-title">Seção: Matriz de Riscos & Assinaturas</span>
                    <div class="catalogo-item-desc">Exibe a grade de passos na Aba 4 e a página 2 (Verso Oficial) da ficha impressa.</div>
                </div>
                <span class="badge-status-ativo"><i class="fa-solid fa-check"></i> Obrigatória / Ativa</span>
            </div>
        `;
    }

    function renderCatalogAuditoria() {
        const tbody = document.getElementById('cat-list-auditoria');
        if (!tbody) return;

        const filter = catSearchAuditoria ? catSearchAuditoria.value.trim().toLowerCase() : '';
        const list = (catalogState.auditoria || []).filter(a => {
            if (!filter) return true;
            const text = `${a.usuarioNome} ${a.tipo} ${a.acao} ${a.itemNome} ${a.detalhes}`.toLowerCase();
            return text.includes(filter);
        });

        if (list.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #94a3b8; padding: 20px;">Nenhum registro de auditoria.</td></tr>';
            return;
        }

        tbody.innerHTML = list.map(a => {
            let dataFmt = '-';
            if (a.timestamp) {
                const dt = a.timestamp.toDate ? a.timestamp.toDate() : new Date(a.timestamp);
                dataFmt = dt.toLocaleString('pt-BR');
            }
            const acaoBadges = {
                CRIAR: '<span class="badge-status-ativo"><i class="fa-solid fa-plus"></i> Criado</span>',
                EDITAR: '<span class="badge-executante-role"><i class="fa-solid fa-pen"></i> Editado</span>',
                DESATIVAR: '<span class="badge-status-inativo"><i class="fa-solid fa-ban"></i> Desativado</span>',
                ATIVAR: '<span class="badge-status-ativo"><i class="fa-solid fa-check"></i> Ativado</span>',
                REORDENAR: '<span class="badge-gestor-role"><i class="fa-solid fa-arrow-down-up-across-line"></i> Reordenado</span>'
            };
            return `
                <tr>
                    <td><small>${dataFmt}</small></td>
                    <td><strong>${escapeHtml(a.usuarioNome || 'Usuário')}</strong></td>
                    <td><span class="badge-admin">${escapeHtml(a.tipo)}</span></td>
                    <td>${acaoBadges[a.acao] || a.acao}</td>
                    <td>${escapeHtml(a.itemNome || '')} ${a.detalhes ? `<small style="color: #64748b;">(${escapeHtml(a.detalhes)})</small>` : ''}</td>
                </tr>
            `;
        }).join('');
    }

    function attachCatalogItemListeners(container, type) {
        // Reordenar Up
        container.querySelectorAll('.btn-order-up').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                moveCatalogItemOrder(type, id, -1);
            });
        });

        // Reordenar Down
        container.querySelectorAll('.btn-order-down').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                moveCatalogItemOrder(type, id, 1);
            });
        });

        // Editar
        container.querySelectorAll('.btn-edit-cat').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                openCatalogItemModal(type, id);
            });
        });

        // Toggle Ativar / Desativar
        container.querySelectorAll('.btn-toggle-cat').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const isCurrentlyActive = btn.getAttribute('data-status') === 'true';
                toggleCatalogItemStatus(type, id, !isCurrentlyActive);
            });
        });
    }

    async function toggleCatalogItemStatus(type, id, newStatus) {
        const collectionMap = {
            passos: 'catalogo_passos',
            riscos: 'catalogo_riscos',
            areas: 'catalogo_areas_restritas',
            epis: 'catalogo_epis',
            pt: 'catalogo_pt'
        };

        const colName = collectionMap[type];
        const item = catalogState[type].find(i => i.id === id);
        if (!item) return;

        try {
            item.ativo = newStatus;
            item.atualizadoEm = firebase.firestore.FieldValue.serverTimestamp();

            await db.collection(colName).doc(id).set(item, { merge: true });

            await logCatalogAudit(type, newStatus ? 'ATIVAR' : 'DESATIVAR', item.nome || item.passo || item.risco, `Status alterado para ${newStatus ? 'Ativo' : 'Inativo'}`);

            renderCatalogDashboard();
            renderDynamicFormCatalogs();
            showToastMessage(`Item ${newStatus ? 'ativado' : 'desativado'} com sucesso!`);
        } catch (error) {
            console.error('Erro ao alternar status do item:', error);
            showToastMessage('Erro ao salvar no Firestore: ' + error.message, 'danger');
        }
    }

    async function moveCatalogItemOrder(type, id, direction) {
        const collectionMap = {
            passos: 'catalogo_passos',
            riscos: 'catalogo_riscos',
            areas: 'catalogo_areas_restritas',
            epis: 'catalogo_epis',
            pt: 'catalogo_pt'
        };
        const colName = collectionMap[type];
        const list = catalogState[type];
        const index = list.findIndex(i => i.id === id);
        if (index < 0) return;

        const newIndex = index + direction;
        if (newIndex < 0 || newIndex >= list.length) return;

        // Troca posições
        const temp = list[index];
        list[index] = list[newIndex];
        list[newIndex] = temp;

        // Atualiza campos ordem
        list.forEach((it, idx) => it.ordem = idx + 1);

        try {
            const batch = db.batch();
            list.forEach(it => {
                const ref = db.collection(colName).doc(it.id);
                batch.set(ref, it, { merge: true });
            });
            await batch.commit();

            await logCatalogAudit(type, 'REORDENAR', temp.nome || temp.passo || temp.risco, `Posição alterada de #${index + 1} para #${newIndex + 1}`);

            renderCatalogDashboard();
            renderDynamicFormCatalogs();
        } catch (error) {
            console.error('Erro ao reordenar:', error);
            showToastMessage('Erro ao reordenar: ' + error.message, 'danger');
        }
    }

    function openCatalogItemModal(type, id = null) {
        editingCatalogItem = { type, id };
        if (catModalError) catModalError.classList.add('hidden');

        // Configura visibilidade de campos conforme o tipo
        if (groupCatRecursos) groupCatRecursos.classList.toggle('hidden', type !== 'passos');
        if (groupCatCategoria) groupCatCategoria.classList.toggle('hidden', type !== 'riscos');
        if (groupCatIcone) groupCatIcone.classList.toggle('hidden', type !== 'riscos' && type !== 'epis' && type !== 'areas' && type !== 'pt');
        if (groupCatTipoEpi) groupCatTipoEpi.classList.toggle('hidden', type !== 'epis');
        if (groupCatEfeito) groupCatEfeito.classList.toggle('hidden', type !== 'riscos');
        if (groupCatControles) groupCatControles.classList.toggle('hidden', type !== 'riscos');

        const typeLabels = {
            passos: 'Passo Padrão da Atividade',
            riscos: 'Risco, Efeito & Controles',
            areas: 'Área Classificada / Restrita',
            epis: 'EPI / EPC',
            pt: 'Atividade que Requer PT'
        };

        if (lblCatNome) {
            if (type === 'passos') lblCatNome.textContent = 'Descrição do Passo da Tarefa *';
            else if (type === 'riscos') lblCatNome.textContent = 'Nome do Risco *';
            else lblCatNome.textContent = 'Nome do Item *';
        }

        if (id) {
            // Edição
            const item = catalogState[type].find(i => i.id === id);
            if (modalCatTitle) modalCatTitle.innerHTML = `<i class="fa-solid fa-pen-to-square"></i> Editar ${typeLabels[type] || 'Item'}`;
            if (modalCatNome) modalCatNome.value = item ? (item.nome || item.passo || item.risco || '') : '';
            if (modalCatRecursos) modalCatRecursos.value = item ? (item.recursos || '') : '';
            if (modalCatCategoria) modalCatCategoria.value = item ? (item.categoria || 'altura') : 'altura';
            if (modalCatIcone) modalCatIcone.value = item ? (item.icone || 'fa-solid fa-shield') : 'fa-solid fa-shield';
            if (modalCatIconePreview) modalCatIconePreview.innerHTML = `<i class="${item && item.icone ? item.icone : 'fa-solid fa-shield'}"></i>`;
            if (modalCatTipoEpi) modalCatTipoEpi.value = item ? (item.tipo || 'EPI') : 'EPI';
            if (modalCatEfeito) modalCatEfeito.value = item ? (item.efeito || '') : '';
            if (modalCatControles) modalCatControles.value = item ? (item.controles || '') : '';
            if (modalCatAtivo) modalCatAtivo.checked = item ? (item.ativo !== false) : true;
        } else {
            // Novo
            if (modalCatTitle) modalCatTitle.innerHTML = `<i class="fa-solid fa-plus-circle"></i> Novo ${typeLabels[type] || 'Item'}`;
            if (modalCatNome) modalCatNome.value = '';
            if (modalCatRecursos) modalCatRecursos.value = '';
            if (modalCatCategoria) modalCatCategoria.value = 'altura';
            if (modalCatIcone) modalCatIcone.value = type === 'riscos' ? 'fa-solid fa-triangle-exclamation' : (type === 'epis' ? 'fa-solid fa-vest' : 'fa-solid fa-location-dot');
            if (modalCatIconePreview) modalCatIconePreview.innerHTML = `<i class="${modalCatIcone.value}"></i>`;
            if (modalCatTipoEpi) modalCatTipoEpi.value = 'EPI';
            if (modalCatEfeito) modalCatEfeito.value = '';
            if (modalCatControles) modalCatControles.value = '';
            if (modalCatAtivo) modalCatAtivo.checked = true;
        }

        if (modalCatalogoItem) modalCatalogoItem.classList.remove('hidden');
    }

    function closeCatalogItemModal() {
        if (modalCatalogoItem) modalCatalogoItem.classList.add('hidden');
        editingCatalogItem = { type: null, id: null };
    }

    async function saveCatalogItem() {
        const { type, id } = editingCatalogItem;
        if (!type) return;

        const nome = modalCatNome ? modalCatNome.value.trim() : '';
        if (!nome) {
            showCatModalError('O nome / descrição é obrigatório.');
            return;
        }

        const collectionMap = {
            passos: 'catalogo_passos',
            riscos: 'catalogo_riscos',
            areas: 'catalogo_areas_restritas',
            epis: 'catalogo_epis',
            pt: 'catalogo_pt'
        };
        const colName = collectionMap[type];

        const isNew = !id;
        const itemId = id || (`${type}_` + Date.now() + '_' + Math.random().toString(36).substr(2, 4));

        const catNames = {
            altura: "Altura & Quedas",
            eletrico: "Elétricos",
            mecanico: "Mecânicos & Físicos",
            quimico: "Químicos & Ambientais",
            ergonomico: "Ergonômicos & Biológicos",
            veiculos: "Veículos & Trânsito"
        };

        const itemData = {
            id: itemId,
            ativo: modalCatAtivo ? modalCatAtivo.checked : true,
            ordem: isNew ? (catalogState[type].length + 1) : (catalogState[type].find(i => i.id === id)?.ordem || 1),
            atualizadoEm: firebase.firestore.FieldValue.serverTimestamp(),
            alteradoPor: currentUser.uid,
            alteradoPorNome: currentUser.name || currentUser.email
        };

        if (type === 'passos') {
            itemData.passo = nome;
            itemData.recursos = modalCatRecursos ? modalCatRecursos.value.trim() : '';
        } else if (type === 'riscos') {
            itemData.risco = nome;
            itemData.categoria = modalCatCategoria ? modalCatCategoria.value : 'altura';
            itemData.catNome = catNames[itemData.categoria] || 'Geral';
            itemData.icone = modalCatIcone ? modalCatIcone.value.trim() : 'fa-solid fa-triangle-exclamation';
            itemData.efeito = modalCatEfeito ? modalCatEfeito.value.trim() : '';
            itemData.controles = modalCatControles ? modalCatControles.value.trim() : '';
        } else if (type === 'areas') {
            itemData.nome = nome;
            itemData.icone = modalCatIcone ? modalCatIcone.value.trim() : 'fa-solid fa-location-dot';
        } else if (type === 'epis') {
            itemData.nome = nome;
            itemData.tipo = modalCatTipoEpi ? modalCatTipoEpi.value : 'EPI';
            itemData.icone = modalCatIcone ? modalCatIcone.value.trim() : (itemData.tipo === 'EPI' ? 'fa-solid fa-vest' : 'fa-solid fa-shield-cat');
        } else if (type === 'pt') {
            itemData.nome = nome;
            itemData.icone = modalCatIcone ? modalCatIcone.value.trim() : 'fa-solid fa-file-shield';
        }

        try {
            if (btnSaveCatItem) btnSaveCatItem.disabled = true;

            await db.collection(colName).doc(itemId).set(itemData, { merge: true });

            if (isNew) {
                catalogState[type].push(itemData);
                await logCatalogAudit(type, 'CRIAR', nome, 'Novo item adicionado ao catálogo');
            } else {
                const idx = catalogState[type].findIndex(i => i.id === id);
                if (idx >= 0) catalogState[type][idx] = { ...catalogState[type][idx], ...itemData };
                await logCatalogAudit(type, 'EDITAR', nome, 'Item atualizado');
            }

            closeCatalogItemModal();
            renderCatalogDashboard();
            renderDynamicFormCatalogs();
            showToastMessage('Item salvo no catálogo com sucesso!');
        } catch (error) {
            console.error('Erro ao salvar item do catálogo:', error);
            showCatModalError('Erro ao salvar: ' + error.message);
        } finally {
            if (btnSaveCatItem) btnSaveCatItem.disabled = false;
        }
    }

    function showCatModalError(msg) {
        if (catModalErrorText) catModalErrorText.textContent = msg;
        if (catModalError) catModalError.classList.remove('hidden');
    }

    async function logCatalogAudit(tipo, acao, itemNome, detalhes) {
        try {
            const entry = {
                usuarioUid: currentUser.uid || 'anon',
                usuarioNome: currentUser.name || currentUser.email || 'Usuário',
                tipo: tipo,
                acao: acao,
                itemNome: itemNome || '',
                detalhes: detalhes || '',
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            };
            await db.collection('catalogo_auditoria').add(entry);
            catalogState.auditoria.unshift({ ...entry, timestamp: new Date() });
            renderCatalogAuditoria();
        } catch (e) {
            console.warn('Erro ao registrar log de auditoria:', e);
        }
    }

    async function seedDefaultCatalogs() {
        showToastMessage('Sincronizando catálogos padrão com o banco...');
        try {
            const batch = db.batch();

            // 1. Passos
            DEFAULT_PASSOS_CATALOG.forEach(p => {
                const ref = db.collection('catalogo_passos').doc(p.id);
                batch.set(ref, p, { merge: true });
            });

            // 2. Riscos
            DEFAULT_RISK_CATALOG.forEach(r => {
                const ref = db.collection('catalogo_riscos').doc(r.id);
                batch.set(ref, r, { merge: true });
            });

            // 3. Áreas
            DEFAULT_AREAS_CATALOG.forEach(a => {
                const ref = db.collection('catalogo_areas_restritas').doc(a.id);
                batch.set(ref, a, { merge: true });
            });

            // 4. EPIs
            DEFAULT_EPIS_CATALOG.forEach(e => {
                const ref = db.collection('catalogo_epis').doc(e.id);
                batch.set(ref, e, { merge: true });
            });

            // 5. PT
            DEFAULT_PT_CATALOG.forEach(pt => {
                const ref = db.collection('catalogo_pt').doc(pt.id);
                batch.set(ref, pt, { merge: true });
            });

            await batch.commit();
            await logCatalogAudit('sistema', 'CRIAR', 'Catálogo Geral', 'Sincronização de itens padrão de fábrica');

            await loadAllCatalogsFromFirestore();
            renderCatalogDashboard();
            showToastMessage('Catálogos padrão sincronizados com sucesso!');
        } catch (error) {
            console.error('Erro ao semear catálogos:', error);
            showToastMessage('Erro ao semear: ' + error.message, 'danger');
        }
    }

    // --- STEP LIBRARY MODAL (Executante em Tab 4) ---
    function openStepLibraryModal() {
        if (!modalStepLibrary) return;
        renderStepLibraryModal();
        modalStepLibrary.classList.remove('hidden');
        if (stepLibSearch) {
            stepLibSearch.value = '';
            setTimeout(() => stepLibSearch.focus(), 100);
        }
    }

    function closeStepLibraryModal() {
        if (modalStepLibrary) modalStepLibrary.classList.add('hidden');
    }

    function renderStepLibraryModal() {
        if (!stepLibList) return;

        const filter = stepLibSearch ? stepLibSearch.value.trim().toLowerCase() : '';
        const activeSteps = (catalogState.passos || []).filter(p => p.ativo !== false);
        const filtered = activeSteps.filter(p => !filter || p.passo.toLowerCase().includes(filter) || (p.recursos && p.recursos.toLowerCase().includes(filter)));

        if (filtered.length === 0) {
            stepLibList.innerHTML = '<div class="catalogo-empty-state"><i class="fa-solid fa-book-bookmark"></i><p>Nenhum passo padrão encontrado.</p></div>';
            return;
        }

        stepLibList.innerHTML = filtered.map(item => `
            <div class="catalogo-item-card" style="cursor: pointer;">
                <div class="catalogo-item-info">
                    <span class="catalogo-item-title">${escapeHtml(item.passo)}</span>
                    ${item.recursos ? `<div class="catalogo-item-desc"><i class="fa-solid fa-wrench"></i> <strong>Recursos Recomendados:</strong> ${escapeHtml(item.recursos)}</div>` : ''}
                </div>
                <button type="button" class="btn btn-primary btn-sm btn-use-step" data-id="${item.id}">
                    <i class="fa-solid fa-plus"></i> Usar Passo
                </button>
            </div>
        `).join('');

        stepLibList.querySelectorAll('.btn-use-step, .catalogo-item-card').forEach(el => {
            el.addEventListener('click', (e) => {
                const btn = el.classList.contains('btn-use-step') ? el : el.querySelector('.btn-use-step');
                if (!btn) return;
                const id = btn.getAttribute('data-id');
                const step = activeSteps.find(s => s.id === id);
                if (step) {
                    setInputValue('step-passo', step.passo);
                    if (step.recursos) {
                        setInputValue('step-recursos', step.recursos);
                    }
                    closeStepLibraryModal();
                    document.getElementById('step-passo').focus();
                    showToastMessage('Passo padrão selecionado!');
                }
            });
        });
    }

    // --- FUNÇÕES UTILITÁRIAS ---
    function getInputValue(id) {
        const el = document.getElementById(id);
        return el ? el.value : '';
    }

    function setInputValue(id, val) {
        const el = document.getElementById(id);
        if (el) el.value = val !== undefined && val !== null ? val : '';
    }

    function getRadioValue(name) {
        const checked = document.querySelector(`input[name="${name}"]:checked`);
        return checked ? checked.value : '';
    }

    function setRadioValue(name, val) {
        const radios = document.querySelectorAll(`input[name="${name}"]`);
        radios.forEach(r => {
            r.checked = (r.value === val);
        });
    }

    function showToastMessage(msg, type = 'success') {
        if (!toastBanner || !toastMsg) return;
        toastMsg.textContent = msg;
        toastBanner.classList.remove('hidden');
        setTimeout(() => {
            toastBanner.classList.add('hidden');
        }, 3200);
    }

    function formatDateBR(dateStr) {
        if (!dateStr) return '';
        const parts = dateStr.split('-');
        if (parts.length === 3) {
            return `${parts[2]}/${parts[1]}/${parts[0]}`;
        }
        return dateStr;
    }

    function escapeHtml(text) {
        if (!text) return '';
        return String(text)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
}

// Inicia aplicação quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', startAprApp);
