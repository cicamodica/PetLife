
# Metodologia

A metodologia adotada para conduzir o desenvolvimento do Pet Life é a ágil Scrum, famosa por sua capacidade de organizar o trabalho em ciclos curtos (sprints), colaborativos e altamente adaptáveis. A dinâmica do Scrum permite acompanhar a evolução do aplicativo de forma contínua, garantindo entregas frequentes, correções rápidas e alinhamento constante entre os membros do time, sempre focando na melhoria da experiência de tutores e veterinários — usuários centrais da solução. 

<br>

## Relação de Ambientes de Trabalho

Os artefatos do projeto são produzidos em diferentes plataformas. A tabela a seguir apresenta os ambientes, suas plataformas e o link de acesso. Além disso, contempla os frameworks e os recursos adotados para o desenvolvimento móvel. 

<br>

| Ambiente | Plataforma | Link de Acesso |
| :--- | :--- | :--- |
| Repositório do código-fonte | GitHub (organização ICEI-PUC-Minas-PMV-ADS) | [https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t7-g1-petlife](https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t7-g1-petlife) |
| Gerenciamento de Tarefas do Projeto | GitHub Projects | [Quadro de projeto (Kanban)](https://github.com/orgs/ICEI-PUC-Minas-PMV-ADS/projects/2570)|
| Comunicação (reuniões e alinhamentos) | Microsoft Teams / WhatsApp |[Daily](https://teams.microsoft.com/meet/36141619449188?p=ObhjCKSPk3qt4CDh3x)/[Grupo PUC Eixo 3 \|PetLife](https://chat.whatsapp.com/HSnl8YIJAdk69vf09S2IQ7?mode=gi_t)|
| Prototipação de UI/UX | Figma | [Projeto PetLife](https://www.figma.com/make/LyTlsfB4d5RSnKgftVikKw/Pet-Life-Mobile-App-Wireframe?t=YLzKHRHWBxRPhgqi-1) | 
| Diagramas (fluxos/arquitetura) | draw.io / dbdiagram.io / Lucidchart | |
| Framework mobile | React Native | |
| Hospedagem | | |
| Banco de Dados | | |
| Desenvolvimento mobile | | |

<br>

## Controle de Versão

A ferramenta de controle de versão adotada é o **Git** e o repositório é hospedado no GitHub. 

<br>

### Convenção de branches

O projeto segue a seguinte convenção para **branches de linha principal**: 
 
- **main**: versão estável, aprovada e pronta para entrega. 

- **unstable**: versão testada, porém potencialmente instável. 

- **testing**: versão destinada a testes e validações. 

- **dev**: versão ativa de desenvolvimento. 

Para cada requisito, história ou correção, é criada uma branch específica, seguindo o padrão: 

`<tipo>/<descricao-curta>`

<br>

**Exemplos** 

- feature/US01-cadastro-pet 

- fix/validacao-nome-pet 

- docs/historias-usuario 

Isso garante isolamento das funcionalidades e facilita revisões por meio de Pull Requests. 

<br>

## Commits, merges e tags 

As mensagens de **commit** seguem o padrão recomendado: 

- **Commits pequenos e focados**; 

- **Verbo no imperativo** (adiciona, corrige, ajusta…); 

- **Mensagem clara e objetiva**; 

- Evitar commits diretos na main; 

- Pelo menos **um colega revisa a PR** antes de integrar. 

<br>

**Exemplos de commits**: 

- feat: adiciona tela de cadastro de pet (US01); 

- fix: corrige validação da idade do pet; 

- docs: atualiza fluxo de navegação no README. 
 
<br>

**Merges**: integração via **Pull Request (PR)**, com no mínimo **1 revisor**. Para manter o histórico claro, a equipe privilegia **rebase** em branches de uma pessoa e **merge commit** quando a branch é colaborativa (conforme as diretrizes do material interno). 
 
**Tags**: releases identificadas no main por tags semânticas (v0.1.0, v0.2.0, ...), facilitando auditoria e rollback (prática alinhada aos fluxos Git mais usados). 

Essas práticas organizam o histórico, facilitam auditorias e reduzem possíveis conflitos de código. 
 
<br>

### Issues e etiquetas 

Quanto à gerência de **issues**, adotam-se as seguintes etiquetas: 

- **documentation**: melhorias ou acréscimos na documentação 

- **bug**: falhas/defeitos identificados 

- **enhancement**: melhorias ou refatorações 

- **feature**: novas funcionalidades 

As issues são vinculadas ao **GitHub Projects (kanban)**, a PRs relacionadas e, quando aplicável, a milestones — prática recomendada pela própria documentação do GitHub para planejamento e rastreabilidade. 
 
<br>

## Gerenciamento de Projeto

### Divisão de Papéis

A equipe utiliza **Scrum** como base metodológica, com a seguinte organização: 

**Scrum Master**: Matheus — responsável por garantir as cerimônias do Scrum e remover impedimentos.  

**Product Owner**: Maria Cecília — responsável por priorizar o backlog do produto, assegurando que as funcionalidades desenvolvidas atendam às necessidades e aos problemas reais de tutores e veterinários. 

**Equipe de Desenvolvimento**: Lara, Lucas, Mariana — responsáveis por programarem o aplicativo PetLife atendendo à restrição de uso exclusivo do framework React Native e a implementação da arquitetura de armazenamento local, seguindo os requisitos funcionais e técnicos definidos.   

**Equipe de Design (UI/UX)**: Márcia e Erison — responsáveis por desenvolverem wireframes, protótipos e o fluxo visual do apicativo no Figma, garantindo usabilidade e experiência consistente aos usuários. 

<br>

>Observação 
Os papéis acima seguem o modelo de referência de Scrum (SM, PO e Time de Desenvolvimento), conforme boas práticas amplamente difundidas.

<br>

### Processo

O trabalho é organizado em Sprints. A priorização é guiada por **Histórias de Usuário** (perfis Tutor e Veterinário) e **Requisitos Funcionais** que compõem o **Product Backlog**. 

O grupo acompanha a execução das tarefas e status de desenvolvimento pelo **GitHub Projects**, em um **Kanban** com as seguintes colunas: 

- **Product Backlog**: recebe ideias, requisitos e histórias ainda não iniciadas. 

- **To Do (Sprint Backlog)**: tarefas planejadas para a Sprint atual. 

- **In Progress**: tarefas em desenvolvimento. 

- **Done**: funcionalidades do PetLife finalizadas, aprovadas e integradas à versão principal da aplicação. 

Esse processo assegura visibilidade, colaboração e rastreabilidade entre requisitos, issues, PRs e entregas — exatamente o uso recomendado pela documentação do 
**GitHub Projects**.

<br>

### Ferramentas

As ferramentas adotadas no desenvolvimento do PetLife foram selecionadas por oferecerem integração fluida, colaboração contínua, acesso gratuito e compatibilidade direta com práticas ágeis. Cada uma desempenha um papel estratégico dentro do fluxo de trabalho: 

**GitHub** — versionamento do código-fonte, Projects (Kanban) / quadro de gestão de tarefas e Pull Requests para revisão, garantindo total   rastreabilidade entre o desenvolvimento e os requisitos. 

**Visual Studio Code (VS Code)** — esse editor de código foi selecionado por possuir uma integração nativa e fluida com o sistema de versionamento (Git/GitHub), além de ser altamente otimizado para a linguagem do React Native. 

**Figma** — prototipação colaborativa de telas e fluxos (UI/UX). Escolhemos essa ferramenta por melhor captar as necessidades da nossa solução e permitir a colaboração visual de toda a equipe simultaneamente. 

**draw.io (diagrams.net) / dbdiagram.io /Lucidchart** — modelagem de fluxos/arquitetura e diagramas diversos. Utilizamos essas ferramentas para criar diagramas do aplicativo móvel e por permitir a colaboração visual de toda a equipe. 

**WhatsApp** e **Microsoft Teams** — comunicação síncrona/assíncrona para alinhamentos rápidos e reuniões.  

**React Native** — framework mobile que permite a criação de aplicativos nativos para iOS e Android com uma única base de código, otimizando tempo e recursos da equipe.
