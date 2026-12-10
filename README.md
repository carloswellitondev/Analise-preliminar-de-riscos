# ESPECIFICAÇÃO TÉCNICA E ARQUITETURAL DO SISTEMA (SAD / SRS)
## Sistema Web APR Vetria — Análise Preliminar de Risco Operacional
**Empresa:** Vetorial Mineração  
**Projeto:** `apr-vetria` (Google Cloud / Firebase Platform)  
**Versão do Documento:** 2.4.0 — Produção  
**Classificação:** Documentação Técnica de Engenharia de Software (Nível Staff / Senior Lead)  
**Data:** 27 de Setembro de 2026  

## Teste o sistema
**email:** teste@gmail.com //operador
**senha:** 123456

**email:** gestor@gmail.com //gestor/avaliador
**senha:** 123456

**email:** analista@gmail.com //analista
**senha:** 123456

---

## 1. VISÃO GERAL EXECUTIVA & ARQUITETURA DE SISTEMA

### 1.1 Objetivo e Contexto de Negócio
O **Sistema Web APR Vetria** é uma solução de missão crítica desenvolvida para digitalizar e padronizar o ciclo de vida das **Análises Preliminares de Risco (APR)** na operação da **Vetorial Mineração**. O sistema substitui formulários físicos em papel por uma aplicação web orientada a conformidade regulatória (NR-01, NR-10, NR-22, NR-33 e NR-35), garantindo integridade forense das assinaturas digitais em campo, controle de acesso baseado em papéis (RBAC), catálogo centralizado de perigos/medidas de controle e emissão documental fiel ao padrão físico de engenharia de segurança (layout técnico A4 landscape em exatamente duas páginas).

### 1.2 Arquitetura Tecnológica
A arquitetura adota o paradigma **Serverless Jamstack**, desacoplando totalmente a camada de apresentação da camada de autenticação, persistência e governança em nuvem:

```mermaid
flowchart TB
    subgraph Client["Camada Cliente (Navegador / Tablet / Mobile)"]
        UI["SPA (Single Page Application)\nHTML5 Semântico + CSS3 Grid/Flex"]
        JS["Motor de Aplicação (apr_app.js)\nState Management + Canvas API + PDF Engine + SecondaryApp IAM"]
        Storage["Armazenamento Local\nSession Token (localStorage)"]
    end

    subgraph FirebaseHosting["Firebase Hosting (Edge CDN)"]
        HHeaders["Cabeçalhos de Segurança\nCSP Restritivo (apis.google.com, cdnjs) + X-Frame-Options SAMEORIGIN"]
        Static["Assets Estáticos\napr.html, apr_app.js, apr_styles.css"]
    end

    subgraph GCPBackend["Backend em Nuvem (Google Cloud / Firebase - Plano Spark Gratuito)"]
        Auth["Firebase Authentication\n(Email/Senha, Identity Toolkit API)"]
        Firestore[("Cloud Firestore\nNoSQL Document Store + Regras isActive()")]
    end

    Client -->|HTTPS / WSS| FirebaseHosting
    JS -->|Autenticação & Sessões| Auth
    JS -->|Criação de Contas via Instância Secundária| Auth
    JS -->|Persistência, Catálogos & IAM Seguro| Firestore
```

### 1.3 Stack de Tecnologias & Bibliotecas
| Camada | Tecnologia / Biblioteca | Versão / Padrão | Finalidade |
| :--- | :--- | :--- | :--- |
| **Frontend Runtime** | Vanilla JavaScript (ES2022+) | Native Browser Engine | Performance extrema, zero overhead de frameworks pesados |
| **Estilização** | CSS3 Moderno & Custom Properties | BEM / Modular | Design responsivo, tema corporativo e layout de impressão |
| **Hospedagem & CDN** | Firebase Hosting | HTTP/2 Edge CDN | Distribuição global com headers de hardening de segurança |
| **Autenticação** | Firebase Auth Client SDK | 10.14.1 Compat | Gerenciamento de credenciais e tokens JWT |
| **Banco de Dados** | Cloud Firestore | NoSQL Datastore | Armazenamento de APRs, usuários, sessões e catálogos |
| **Gestão de Identidades (IAM)** | Secondary App Pattern (Client-Side) | Firebase Auth Compat | Criação de usuários no plano Spark sem deslogar o admin |
| **Assinatura Digital** | HTML5 Canvas 2D API | Native (`willReadFrequently: true`) | Captura biométrica de traço de membros, líder e dono da área |
| **Renderização PDF** | `html2pdf.js` / `html2canvas` | 0.10.1 (CDN com SRI) | Transpilação do DOM para PDF vetorial em padrão A4 |
| **Validação em Campo** | `qrcode.js` | 1.0.0 (CDN com SRI) | Geração de QR Code dinâmico para auditoria móvel rápida |
| **Tipografia & Ícones** | FontAwesome Free | 6.5.1 | Iconografia padronizada de segurança do trabalho |

---

## 2. ESCOPO DO SISTEMA: O QUE FAZ VS. O QUE NÃO FAZ

### 2.1 O que o Sistema FAZ (Escopo Positivo)
1. **Autenticação e Sessão Concorrente Controlada:**
   - Autentica usuários cadastrados via e-mail corporativo e senha (mínimo de 10 caracteres).
   - Bloqueia login simultâneo da mesma conta em múltiplos navegadores através de token de sessão único atômico (`sessions/{uid}`).
   - Executa heartbeat de sessão (a cada 60 segundos) com expiração automática após 2 horas de inatividade.
2. **Ciclo de Vida da APR (Análise Preliminar de Risco):**
   - Criação de nova APR em branco com isolamento garantido de dados e assinaturas anteriores.
   - Preenchimento em 5 etapas progressivas:
     - **Aba 1 (Identificação):** Título, setor, empresa executante, data/hora, número da APR, seleção de Áreas Classificadas/Restritas.
     - **Aba 2 (Permissão de Trabalho):** Atividades críticas que exigem PT específica (Espaço Confinado, Trabalho a Quente, Altura, etc.) e checklist de conformidade.
     - **Aba 3 (EPIs & Dever de Recusa):** Seleção categorizada de EPIs e EPCs requeridos; registro compulsório do exercício do Dever de Recusa (caso acionado).
     - **Aba 4 (Matriz de Riscos):** Mapeamento granular de passos da atividade, perigos associados, danos/consequências e medidas mitigadoras de controle.
     - **Aba 5 (Equipe & Assinaturas):** Cadastro de até 10 integrantes da equipe executante com assinatura em tela; assinaturas obrigatórias do Líder e do Dono da Área.
3. **Bloqueio Pós-Salvamento (Imutabilidade Forense para Executante):**
   - Após o salvamento formal pelo perfil `executante`, a APR é categorizada como `finalizada: true` (`concluida`).
   - O formulário torna-se **estritamente somente-leitura** para o executante, desabilitando todos os inputs e pads de assinatura para evitar alterações pós-fato.
4. **Visualização & Exportação Fidedigna em Padrão Industrial (A4 Landscape):**
   - Renderização prévia de impressão em exatamente duas páginas A4 horizontais, espelhando fielmente o layout oficial da Vetorial Mineração.
   - Exportação direta para PDF de alta fidelidade e botão de impressão nativa via browser.
5. **Dashboard Operacional e Governança:**
   - Visão consolidada para Gestores e Administradores com cálculo em tempo real de KPIs (Total, Concluídas, Rascunhos, Hoje, Taxa de Conclusão).
   - Filtragem multidimensional por área operacional, status e período (Hoje, 7 dias, Mês, Todos).
   - Exportação massiva da base em JSON para auditorias corporativas.
6. **Gestão Centralizada de Acessos (IAM Seguro no Plano Spark):**
   - Criação de novos usuários utilizando o padrão de Instância Secundária do Firebase Auth (`secondaryApp`), preservando a sessão ativa do Administrador.
   - Edição direta de perfis funcionais, alternância imediata de status (`Ativar` / `Desativar`) e exclusão de perfil/sessão.
   - Aplicação compulsória de senha com complexidade mínima de 10 dígitos.
7. **Catálogo Dinâmico de Segurança (Módulo Analista/Admin):**
   - Gestão em banco dos catálogos de Passos, Riscos, Áreas Classificadas, EPIs, EPCs e Permissões de Trabalho, com histórico de auditoria de alterações.

### 2.2 O que o Sistema NÃO FAZ (Escopo Negativo / Limitações de Design)
1. **Não é um Workflow de Aprovação Assíncrona Remota:**
   - O sistema **não** envia notificações push, SMS ou e-mails para aprovação remota do Dono da Área. Conforme o procedimento operacional de campo da mineração, a validação do Dono da Área deve ocorrer presencialmente no local de trabalho (in loco), onde ele confere as medidas e assina digitalmente no próprio dispositivo do executante antes da liberação do serviço.
2. **Não possui Edição Colaborativa em Tempo Real Concorrente:**
   - O sistema não utiliza algoritmos de sincronização simultânea multi-cursor (OT / CRDTs). Cada APR é aberta e preenchida por um único usuário executante por vez.
3. **Não opera em Modo Offline com Background Synchronization:**
   - A aplicação exige conectividade com a Internet no momento do carregamento e do salvamento no Firestore. O preenchimento sem sinal não realiza enfileiramento transacional em IndexedDB com resolução autônoma de conflitos.
4. **Não faz Integração Automática com ERP/HR de Terceiros:**
   - O sistema não sincroniza automaticamente dados de demissão/admissão via SAP/Totvs. O gerenciamento de contas é feito pelo Administrador no painel próprio.
5. **Não permite Desbloqueio ou Edição de APR Finalizada por Executantes:**
   - Uma vez submetida como concluída, nenhum executante tem permissão técnica de reabrir ou alterar itens da APR salva.

---

## 3. MODELO DE DADOS & PERSISTÊNCIA (FIRESTORE SCHEMA)

A base de dados é orientada a documentos no Cloud Firestore. Abaixo estão as especificações completas das coleções:

### 3.1 Coleção `users/{uid}`
Armazena os perfis de identidade e privilégios associados às contas do Firebase Auth.

```typescript
interface UserDocument {
    uid: string;                     // Firebase Auth UID (chave primária)
    nome: string;                    // Nome completo do colaborador
    email: string;                   // E-mail corporativo em minúsculas
    role: 'executante' | 'gestor' | 'analista' | 'admin'; // Perfil de autorização
    ativo: boolean;                  // Flag de habilitação da conta (soft-delete / lock)
    criadoPor?: string;              // UID do admin criador
    criadoEm: Timestamp;             // Data de criação
    atualizadoEm: Timestamp;         // Última alteração
}
```

### 3.2 Coleção `sessions/{uid}`
Controla o single-session enforcement e liveness checks.

```typescript
interface SessionDocument {
    uid: string;                     // UID do usuário autenticado
    sessionToken: string;            // UUID randômico único da sessão ativa
    loginEm: Timestamp;              // Momento do login
    expiraEm: string;                // ISO Date string do limite de expiração (2h)
}
```

### 3.3 Coleção `aprs/{aprId}`
Documento mestre contendo o estado integral da Análise Preliminar de Risco.

```typescript
interface AprDocument {
    id: string;                      // Identificador amigável da APR (ex: "APR-1727440000")
    // Metadados de Governança
    criadoPor: string;               // UID do usuário executante criador
    criadoPorNome?: string;          // Nome legível do autor
    criadoEm: Timestamp | string;    // Timestamp de criação
    atualizadoEm: Timestamp | string;// Última gravação
    status: 'rascunho' | 'concluida';// Estado operacional
    finalizada: boolean;             // Flag determinística de bloqueio do formulário
    _isNewDraft?: boolean;           // Flag transitória de rascunho local em edição

    // Seção 1: Identificação & Localização
    titulo: string;                  // Descrição sintética da tarefa
    data: string;                    // Data de execução (YYYY-MM-DD)
    hora: string;                    // Horário de início planejado (HH:MM)
    empresa: string;                 // Empresa responsável / Terceirizada
    setor: string;                   // Área operacional / Instalação
    areasClassificadas: string[];    // Array de strings com as áreas selecionadas

    // Seção 2: Permissões de Trabalho & Regras Críticas
    ptRequerida: boolean;            // Indicador de exigência de PT formal
    ptNumero?: string;               // Número de controle da PT (se aplicável)
    ptAtividades: string[];          // Atividades críticas assinaladas (Trabalho a Quente, Altura, etc.)
    regrasOuroVerificadas: boolean;  // Declaração de ciência e conformidade

    // Seção 3: EPIs, EPCs e Dever de Recusa
    episSelecionados: string[];      // Lista de EPIs assinalados
    epcsSelecionados: string[];      // Lista de EPCs assinalados
    deverRecusaAcionado: boolean;    // Flag de acionamento do Direito/Dever de Recusa
    deverRecusaMotivo?: string;      // Justificativa técnica (se acionado)

    // Seção 4: Matriz de Riscos Operacional
    passos: Array<{
        id: string;                  // ID do passo (ex: "passo_1")
        ordem: number;               // Ordem sequencial de execução
        descricao: string;           // Descrição da etapa de trabalho
        perigos: string;             // Fontes de risco / Perigos
        danos: string;               // Possíveis lesões / Danos materiais / Ambientais
        medidasControle: string;     // Medidas preventivas e mitigatórias compulsórias
    }>;

    // Seção 5: Equipe & Assinaturas Biométricas
    equipe: Array<{
        nome: string;                // Nome do integrante da equipe executante
        empresa: string;             // Razão social / Contratada
        assinaturaDataUrl: string;   // PNG codificado em base64 da assinatura capturada
    }>;
    liderNome: string;               // Nome do Líder da Frente de Trabalho
    liderSigData: string | null;     // PNG base64 da assinatura do Líder
    donoAreaNome: string;            // Nome do Representante / Dono da Área
    donoAreaSigData: string | null;  // PNG base64 da assinatura do Dono da Área
}
```

### 3.4 Coleções de Catálogo (`catalogo_*`)
Gerenciadas pelos papéis `analista` e `admin`:
- `catalogo_passos`: Itens padrão de atividades recorrentes.
- `catalogo_riscos`: Relação canônica de perigos e danos operacionais.
- `catalogo_areas_restritas`: Instalações críticas mapeadas na mina.
- `catalogo_epis`: Catálogo padronizado de EPIs e EPCs.
- `catalogo_pt`: Tipologias de atividades sujeitas a Permissão de Trabalho.
- `catalogo_auditoria`: Logs de auditoria de inserção/edição/remoção nos catálogos.

### 3.5 Índices Compostos (`firestore.indexes.json`)
```json
{
  "indexes": [
    {
      "collectionGroup": "aprs",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "setor", "order": "ASCENDING" },
        { "fieldPath": "data", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "aprs",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "criadoPor", "order": "ASCENDING" },
        { "fieldPath": "data", "order": "DESCENDING" }
      ]
    }
  ]
}
```

---

## 4. MATRIZ DE AUTORIZAÇÃO, CONTROLE DE ACESSO & SEGURANÇA (RBAC)

O sistema implementa o modelo **RBAC (Role-Based Access Control)** auditável.

### 4.1 Tabela de Perfis de Acesso
| Funcionalidade / Operação | Executante | Gestor | Analista | Administrador |
| :--- | :---: | :---: | :---: | :---: |
| **Criar nova APR** | ✅ Sim | ❌ Não | ❌ Não | ❌ Não |
| **Preencher e Assinar APR em Aberto** | ✅ Sim | ❌ Não | ❌ Não | ❌ Não |
| **Salvar / Finalizar APR** | ✅ Sim | ❌ Não | ❌ Não | ❌ Não |
| **Editar APR após Finalizada** | ❌ **Bloqueado** | ❌ Não | ❌ Não | ❌ Não |
| **Visualizar / Imprimir PDF da APR** | ✅ Próprias | ✅ Todas | ✅ Todas | ✅ Todas |
| **Dashboard Operacional & KPIs** | ❌ Oculto | ✅ Visível | ❌ Oculto | ✅ Visível |
| **Filtrar e Exportar Histórico de APRs** | ❌ Não | ✅ Sim | ❌ Não | ✅ Sim |
| **Excluir APRs da Base** | ❌ Não | ❌ Não | ❌ Não | ✅ Sim |
| **Gerenciar Catálogos de Segurança** | ❌ Não | ❌ Não | ✅ Total | ✅ Total |
| **Visualizar Logs de Auditoria** | ❌ Não | ❌ Não | ✅ Somente Leitura | ✅ Total |
| **Gerenciar Usuários (Criar/Editar/Desativar/Excluir)** | ❌ Não | ❌ Não | ❌ Não | ✅ Total |

### 4.2 Camada de Defesa em Profundidade (Security Rules)
No arquivo `firestore.rules`, as diretivas impõem validações severas de autorização e integridade a nível de banco:
- A função auxiliar `isActive()` verifica em tempo de execução se o documento `users/$(request.auth.uid)` possui `ativo == true`. Usuários inativados são rejeitados de imediato em qualquer consulta ou gravação.
- A função `getUserRole()` extrai o perfil canônico do Firestore, eliminando confiança em dados provenientes do cliente.
- Executantes só podem submeter APRs onde `criadoPor == request.auth.uid`.

### 4.3 Hardening de Cabeçalhos HTTP (`firebase.json`)
A entrega estática via Firebase Hosting inclui políticas estritas de proteção web:
- **`X-Frame-Options: SAMEORIGIN`:** Mitiga ataques de Clickjacking.
- **`X-Content-Type-Options: nosniff`:** Previne ataques de confusão de MIME type.
- **`Content-Security-Policy (CSP)`:** Restringe a execução de scripts e conexões estritamente aos domínios autorizados (`gstatic.com`, `apis.google.com`, `cdnjs.cloudflare.com`, `fontawesome.com`, `unpkg.com`, `html2canvas.hertzen.com` e endpoints de autenticação e banco do Google Identity/Firestore). O domínio `apis.google.com` é necessário para o script de suporte interno disparado pelo SDK na inicialização de instâncias do Firebase Auth.
- **Exclusão de Arquivos de Trabalho:** Padrões `*.xlsx`, `*.xls`, `pt_extracted.json`, `pt_catalog.json`, `peri_extracted.json` e scripts de deploy são banidos do upload público, retornando HTTP 404 em caso de requisição externa.

---

## 5. ESPECIFICAÇÃO DAS ROTAS, ABAS E INTERFACES (SPA NAVIGATION)

O sistema opera como uma Single Page Application estruturada em abas visuais e painéis protegidos (`.tab-pane`):

```mermaid
stateDiagram-v2
    [*] --> Autenticacao: Iniciar Aplicação
    Autenticacao --> ValidarPerfil: Login bem-sucedido
    ValidarPerfil --> Bloqueado: ativo == false / sem perfil
    Bloqueado --> Autenticacao: Logout compulsório

    ValidarPerfil --> ExecutanteView: role == 'executante'
    ValidarPerfil --> GestorView: role == 'gestor'
    ValidarPerfil --> AnalistaView: role == 'analista'
    ValidarPerfil --> AdminView: role == 'admin'

    state ExecutanteView {
        tab_identificacao --> tab_regras
        tab_regras --> tab_epis
        tab_epis --> tab_matriz
        tab_matriz --> tab_equipe
        tab_equipe --> tab_visualizar
    }

    state GestorView {
        tab_admin: Histórico e KPIs
        tab_visualizar_gestor: Visualização e PDF
    }

    state AnalistaView {
        tab_catalogo: Catálogo de Riscos e Auditoria
    }

    state AdminView {
        tab_admin_full: Histórico e KPIs Globais
        tab_usuarios: Gestão de Contas (IAM)
        tab_catalogo_full: Catálogos e Auditoria
        tab_visualizar_admin: Emissão Técnica
    }
```

### 5.1 Especificação Detalhada das Telas

#### 1. Tela de Autenticação (`#screen-login`)
- Formulário flutuante em card com validação de formato de e-mail e campo de senha.
- Indicador de carregamento assíncrono com bloqueio de duplo clique.
- Exibição de alertas parametrizados de credenciais incorretas, conta desativada ou sessão concorrente.

#### 2. Barra de Navegação Superior (Header & Breadcrumbs)
- Exibe o logotipo corporativo da Vetorial Mineração.
- Status do usuário logado: Nome, Badge visual de perfil (`Admin`, `Gestor`, `Analista`, `Executante`).
- Contador regressivo dinâmico da sessão (`#session-timer-text` — formato `HH:MM:SS`).
- Botão de logout com limpeza segura de estado e descarte do token local.

#### 3. Painel Administrativo / Dashboard (`#tab-admin`)
- **Cards de Métricas (KPIs):** Total de APRs, Concluídas, Em Rascunho, Geradas Hoje e Taxa de Conclusão (%).
- **Barra de Filtros:** Filtro de busca textual por título/empresa/código, seletor de Área Operacional, seletor de Status e seletor de Período.
- **Tabela Histórica:** Listagem tabular com paginação/scroll virtual, ordenação cronológica decrescente, badges de status e botões de ação:
  - *Visualizar:* Abre a ficha no layout de visualização.
  - *Baixar PDF:* Dispara geração e download direto do arquivo.
  - *Excluir (Admin):* Confirmação modal e remoção definitiva do registro.

#### 4. Painel de Gestão de Usuários (`#tab-usuarios` — Admin Only)
- Listagem de todos os colaboradores registrados no sistema.
- Indicadores visuais de perfil e status (`Ativo` / `Inativo`).
- Ações por linha de usuário:
  - *Editar:* Altera nome e perfil funcional.
  - *Ativar / Desativar:* Alterna imediatamente o acesso da conta sem excluí-la.
  - *Excluir:* Invoca a Cloud Function para eliminação atômica do Auth, Firestore e Sessions.
- Modal de Criação de Usuário com validação de senha forte (mínimo de 10 dígitos).

#### 5. Painel de Catálogo & Configurações (`#tab-catalogo` — Analista & Admin)
- Sub-abas de navegação entre catálogos:
  - Passos Padrão da Atividade (`#cat-pane-passos`)
  - Riscos & Danos (`#cat-pane-riscos`)
  - Áreas Classificadas / Restritas (`#cat-pane-areas`)
  - EPIs & EPCs (`#cat-pane-epis`)
  - Permissões de Trabalho (`#cat-pane-pt`)
  - Auditoria & Rastreabilidade (`#cat-pane-auditoria`)
- CRUD completo com modais de inclusão/edição, alternância de status ativo/inativo e ordenação de exibição.

#### 6. Ficha de Preenchimento da APR (`#tab-identificacao` a `#tab-equipe`)
- Formulário em abas sequenciais com botões "Avançar" e "Voltar".
- Sistema de bloqueio global: Quando a APR está finalizada para executante, renderiza a faixa de aviso `.apr-locked-banner` e desabilita completamente todos os formulários.

#### 7. Visualização & Impressão Técnica (`#tab-visualizar`)
- Renderização em escala visual precisa da folha A4 paisagem (folha 1 e folha 2).
- Controles de emissão:
  - *Botão "Baixar PDF":* Aciona o processamento da biblioteca `html2pdf.js`.
  - *Botão "Imprimir APR":* Invoca `window.print()` do navegador estilizado via CSS print.
  - *Botão "QR Code":* Gera modal com o QR Code para escaneamento e auditoria em campo.

---

## 6. ESPECIFICAÇÃO DETALHADA DAS FUNÇÕES (BACKEND & FRONTEND)

### 6.1 Módulo de Gestão de Identidades no Plano Spark (Client-Side IAM Pattern)
Para operar com custo zero no plano Spark do Firebase (sem dependência de Cloud Functions ou faturação Blaze), a administração de usuários opera sob um padrão client-side rigorosamente protegido por regras de segurança:

#### `handleSaveUser()`
- **Modo Criação (Novo Usuário):**
  1. Valida nome, e-mail e impõe complexidade mínima de senha (`password.length >= 10`).
  2. Inicializa uma instância secundária isolada do Firebase Auth (`firebase.initializeApp(config, 'SecondaryApp_' + Date.now())`), permitindo criar as credenciais via `createUserWithEmailAndPassword()` sem afetar ou encerrar a sessão ativa do Administrador.
  3. Com a conta criada no Auth, persiste o perfil em `users/{newUid}` pelo app principal autenticado como Admin (`role`, `ativo: true`, `criadoPor`, timestamps).
  4. Destrói sumariamente a instância secundária da memória (`secondaryApp.delete()`).
- **Modo Edição (Usuário Existente):**
  - Atualiza diretamente `nome` e `role` em `users/{uid}`. As regras `firestore.rules` validam que a requisição provém de `isAdmin() && isActive()`.

#### `deleteUserFromSystem(uid)`
- Remove o perfil em `users/{uid}` e o documento em `sessions/{uid}`.
- **Modelo de Defesa em Profundidade:** Como o Client SDK do Firebase Auth não permite que um usuário delete a conta de outro no Identity Platform, a exclusão opera como um *Soft Delete definitivo*:
  1. Ao tentar logar, o ouvinte `onAuthStateChanged` não localiza o documento em `users/{uid}` e executa um `signOut()` imediato com erro de acesso.
  2. As regras de banco `firestore.rules` requerem `isActive()`, que verifica a existência de `users/$(request.auth.uid)` com `ativo == true`. Sem o documento, **o banco rejeita 100% de qualquer tentativa de leitura ou gravação**.
  3. O Administrador pode, opcionalmente e a qualquer momento, expurgar permanentemente o e-mail no console do Firebase caso deseje reutilizá-lo.

#### `toggleUserActive(uid, novoStatus)`
- Alterna atomicamente o atributo `ativo` (`true` / `false`) no documento `users/{uid}`.
- Ao inativar um usuário, as regras do Firestore bloqueiam suas requisições imediatamente. Na camada cliente, o heartbeat periódico de 60 segundos detecta a invalidação da sessão e encerra a interface.

---

### 6.2 Frontend: Motor de Aplicação (`apr_app.js`)

#### A. Módulo de Autenticação e Sessão
- `initAuth()`: Escuta transições de estado via `firebase.auth().onAuthStateChanged`. Executa as consultas de verificação de permissão, bloqueia contas inativas ou órfãs (`signOut()` imediato com alerta de segurança) e dispara o setup da UI.
- `registerUserSession(uid)`: Gera token criptográfico único (`sess_...`), armazena no `localStorage` sob a chave `vetorial_apr_session_token` e grava no Firestore em `sessions/{uid}` com TTL de 2 horas.
- `validateActiveSession(uid)`: Compara o token gravado no dispositivo local com o documento em `sessions/{uid}`. Caso haja divergência (indicando que outro login foi realizado em dispositivo distinto) ou caso o tempo limite tenha expirado, retorna `false`, culminando no logout forçado.
- `startSessionTimers(uid)`: Inicializa dois temporizadores assíncronos:
  - *Heartbeat:* Verifica o status da sessão no Firestore a cada 60 segundos.
  - *Regressivo Visual:* Atualiza o cronômetro do cabeçalho a cada 1 segundo.
- `handleUserLogout()`: Cancela temporizadores, expurga a chave do `localStorage`, executa `signOut()` e restabelece a tela inicial de autenticação.
- `applyUserSession(user, redirect)`: Aplica as regras de visibilidade da interface baseando-se no `user.role`, exibindo ou ocultando abas de administração, catálogos e histórico.

#### B. Módulo de Persistência e Ciclo de Vida da APR
- `createNewAprState(initialData)`: Instancia um objeto de APR limpo em memória com identificador baseado em timestamp (`APR-XXXXXXXX`), inicializando matrizes vazias e flags `finalizada: false`, `status: 'rascunho'`, `_isNewDraft: true`.
- `loadAprsFromFirestore()`: Recupera a coleção de APRs autorizada para o usuário (próprias para executante, todas para gestor/admin). Aplica ordenação em memória por data decrescente e hora decrescente para evitar exigência de índices compostos complexos no Firestore.
- `saveCurrentFormToState()`: Serializa todos os campos do DOM (inputs, selects, checkboxes, radios, matriz de passos e base64 dos canvas) para o objeto de estado em memória. Caso a APR esteja bloqueada (`applyAprFormLock(true)`), a função aborta de imediato para garantir imutabilidade.
- `saveStateToStorage(showToast, finalize)`: Persiste o estado da APR no Firestore. Caso `finalize === true` (acionado explicitamente ao concluir a APR ou ao confirmar o salvamento formal), marca `finalizada: true`, `status: 'concluida'` e remove a flag de rascunho, ativando as travas de leitura. Em operações intermediárias de rascunho (como adicionar passos na matriz ou incluir membros), salva o progresso mantendo o formulário desbloqueado para que o usuário possa avançar até a etapa de assinaturas.
- `applyAprFormLock(isLocked)`: Aplica ou remove restrições de edição no formulário. Desabilita todos os inputs, selects e textareas, congela eventos de ponteiro nos canvas (`pointer-events: none`) e injeta a barra de advertência visual `.apr-locked-banner`.

#### C. Módulo de Captura Biométrica & Canvas de Assinaturas
- `setupSignaturePads()`: Mapeia os elementos `<canvas>` de assinatura (Membro, Líder e Dono da Área), configurando os contextos com `{ willReadFrequently: true }` para garantir alta taxa de quadros e eliminar avisos de performance do browser.
- `initCanvasPad(canvas, ctx)`: Registra listeners unificados para eventos de Mouse (`mousedown`, `mousemove`, `mouseup`) e Touch (`touchstart`, `touchmove`, `touchend`), calculando coordenadas normalizadas via `getBoundingClientRect()`.
- `clearCanvas(canvas, ctx)`: Limpa o bitmap do canvas (`clearRect`) e redefine as coordenadas internas do traço. Não dispara sincronizações de estado espúrias para evitar contaminação cruzada entre APRs.
- `isCanvasEmpty(canvas)`: Analisa os dados de pixel através de `getImageData()`, verificando se existe algum pixel com canal alfa diferente de zero.
- `loadCanvasImage(canvas, ctx, dataUrl)`: Reconstrói o traço gráfico no canvas a partir de uma string codificada em base64 PNG.

#### D. Módulo de Renderização do Documento Técnico A4 & Exportação
- `updateOfficialDocView()`: Mapeia minuciosamente cada campo de estado da APR nos elementos correspondentes da ficha impressa oficial (`#official-apr-document`), renderizando tabelas com formatação exata, badges de checkbox e assinaturas dos participantes organizadas em matriz de 6 colunas (2 membros por linha).
- `generatePdfDownload()`: Configura a biblioteca `html2pdf.js` com opções rígidas de layout:
  ```javascript
  {
      margin: 0,
      filename: `APR_${apr.id}_${apr.data}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, willReadFrequently: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }
  }
  ```
  Processa a quebra de página programada entre a folha 1 e a folha 2, gerando o arquivo final.
- `openQrModal()`: Gera um QR Code vetorial via biblioteca `QRCode`, codificando os metadados autenticados da APR para conferência rápida de validade em campo via câmera de smartphone ou tablet.

#### E. Módulo de Catálogos Dinâmicos & Auditoria
- `loadAllCatalogsFromFirestore()`: Carrega em lote todas as coleções de parametrização de segurança (`catalogo_passos`, `catalogo_riscos`, `catalogo_areas_restritas`, etc.).
- `renderDynamicFormCatalogs()`: Popula dinamicamente os formulários de preenchimento (Abas 1 a 4) com os dados sincronizados do banco, garantindo que alterações no catálogo sejam imediatamente refletidas para os executantes.
- `saveCatalogItem()`: Salva ou edita um item de catálogo, disparando compulsoriamente a função `logCatalogAudit()`.
- `logCatalogAudit(tipo, acao, itemNome, detalhes)`: Registra eventos de rastreabilidade na coleção `catalogo_auditoria` com UID do analista, timestamp, endereço IP/agente e alteração realizada.

---

## 7. PLANO DE DEPLOYMENT, OPERAÇÃO & RECUPERAÇÃO DE DESASTRES

### 7.1 Procedimento de Publicação em Produção
O projeto conta com o script de automação `publicar_apr_vetria.bat`, que executa o pipeline de entrega sem custo e compatível com o plano Spark:

```cmd
:: 1. Autenticação e Seleção de Projeto
firebase use apr-vetria

:: 2. Deploy das Regras de Segurança e Índices Compostos
firebase deploy --only firestore:rules,firestore:indexes --project apr-vetria

:: 3. Deploy dos Arquivos Estáticos e Headers de Segurança no Hosting
firebase deploy --only hosting --project apr-vetria
```

### 7.2 Versionamento & Bumping de Cache
Para forçar a invalidação de cache em navegadores corporativos e dispositivos móveis de campo, o arquivo `apr.html` adota a convenção de cache-buster explícito nos links de recursos:
```html
<link rel="stylesheet" href="apr_styles.css?v=20261117_01">
<script src="apr_app.js?v=20261117_01"></script>
```
*Diretiva de Engenharia:* Qualquer atualização em scripts ou folhas de estilo deve ser acompanhada pelo incremento do identificador de versão no padrão `v=YYYYMMDD_NN`.

### 7.3 Segurança Operacional & Incident Response
1. **Comprometimento de Credenciais:** A desativação imediata de um usuário através do painel Administrativo (ou via comando direto `updateUser(uid, { disabled: true })`) invalida os tokens de autorização e o derruba do sistema em no máximo 60 segundos via heartbeat.
2. **Auditoria Forense de APRs:** Os documentos persistidos na coleção `aprs` contêm o carimbo imutável do UID criador, data/hora da finalização e os bitmaps originais das assinaturas, servindo como evidência pericial legal perante o Ministério do Trabalho e Emprego (MTE) e auditorias de certificação ISO 45001.

---
**Documento aprovado por:** Carlos Welliton  
**Homologação Técnica:** Vetorial Mineração — Gerência de Saúde, Segurança e Meio Ambiente (SSMA)
