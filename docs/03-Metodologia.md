
# Metodologia

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a></span>

Descreva aqui a metodologia de trabalho do grupo para atacar o problema. Definições sobre os ambiente de trabalho utilizados pela  equipe para desenvolver o projeto. Abrange a relação de ambientes utilizados, a estrutura para gestão do código fonte, além da definição do processo e ferramenta através dos quais a equipe se organiza (Gestão de Times).

## Relação de Ambientes de Trabalho

Os artefatos do projeto são desenvolvidos a partir de diversas plataformas e a relação dos ambientes com seu respectivo propósito deverá ser apresentada em uma tabela que especifica que detalha Ambiente, Plataforma e Link de Acesso. 
Nota: Vide documento modelo do estudo de caso "Portal de Notícias" e defina também os ambientes e frameworks que serão utilizados no desenvolvimento de aplicações móveis.

## Controle de Versão

A ferramenta de controle de versão adotada no projeto foi o
[Git](https://git-scm.com/), sendo que o [Github](https://github.com)
foi utilizado para hospedagem do repositório.

O projeto segue a seguinte convenção para o nome de branches:

- `main`: versão estável já testada do software
- `unstable`: versão já testada do software, porém instável
- `testing`: versão em testes do software
- `dev`: versão de desenvolvimento do software

Quanto à gerência de issues, o projeto adota a seguinte convenção para
etiquetas:

- `documentation`: melhorias ou acréscimos à documentação
- `bug`: uma funcionalidade encontra-se com problemas
- `enhancement`: uma funcionalidade precisa ser melhorada
- `feature`: uma nova funcionalidade precisa ser introduzida

Discuta como a configuração do projeto foi feita na ferramenta de versionamento escolhida. Exponha como a gerência de tags, merges, commits e branchs é realizada. Discuta como a gerência de issues foi realizada.

> **Links Úteis**:
> - [Microfundamento: Gerência de Configuração](https://pucminas.instructure.com/courses/87878/)
> - [Tutorial GitHub](https://guides.github.com/activities/hello-world/)
> - [Git e Github](https://www.youtube.com/playlist?list=PLHz_AreHm4dm7ZULPAmadvNhH6vk9oNZA)
>  - [Comparando fluxos de trabalho](https://www.atlassian.com/br/git/tutorials/comparing-workflows)
> - [Understanding the GitHub flow](https://guides.github.com/introduction/flow/)
> - [The gitflow workflow - in less than 5 mins](https://www.youtube.com/watch?v=1SXpE08hvGs)

## Gerenciamento de Projeto

### Divisão de Papéis

A equipe utiliza Scrum como base metodológica, com a seguinte organização: 

 

Scrum Master: Matheus — responsável por garantir as cerimônias do Scrum e remover impedimentos.  

Product Owner: Maria Cecília — responsável por priorizar o backlog do produto, assegurando que as funcionalidades desenvolvidas atendam às necessidades e aos problemas reais de tutores e veterinários. 

Equipe de Desenvolvimento: Lara, Lucas, Mariana — responsáveis por programarem o aplicativo PetLife atendendo à restrição de uso exclusivo do framework React Native e a implementação da arquitetura de armazenamento local, seguindo os requisitos funcionais e técnicos definidos.   

Equipe de Design (UI/UX): Márcia e Erison — responsáveis por desenvolverem wireframes, protótipos e o fluxo visual do apicativo no Figma, garantindo usabilidade e experiência consistente aos usuários. 

Observação 

Os papéis acima seguem o modelo de referência de Scrum (SM, PO e Time de Desenvolvimento), conforme boas práticas amplamente difundidas.

### Processo

O trabalho é organizado em Sprints. A priorização é guiada por Histórias de Usuário (perfis Tutor e Veterinário) e Requisitos Funcionais que compõem o Product Backlog. 

O grupo acompanha a execução das tarefas e status de desenvolvimento pelo GitHub Projects, em um Kanban com as seguintes colunas: 

Product Backlog: recebe ideias, requisitos e histórias ainda não iniciadas. 

To Do (Sprint Backlog): tarefas planejadas para a Sprint atual. 

In Progress: tarefas em desenvolvimento. 

Done: funcionalidades do PetLife finalizadas, aprovadas e integradas à versão principal da aplicação. 

Esse processo assegura visibilidade, colaboração e rastreabilidade entre requisitos, issues, PRs e entregas — exatamente o uso recomendado pela documentação do GitHub Projects.

### Ferramentas

As ferramentas adotadas no desenvolvimento do PetLife foram selecionadas por oferecerem integração fluida, colaboração contínua, acesso gratuito e compatibilidade direta com práticas ágeis. Cada uma desempenha um papel estratégico dentro do fluxo de trabalho: 

GitHub — versionamento do código-fonte, Projects (Kanban) / quadro de gestão de tarefas e Pull Requests para revisão, garantindo total   rastreabilidade entre o desenvolvimento e os requisitos. 

Visual Studio Code (VS Code) — esse editor de código foi selecionado por possuir uma integração nativa e fluida com o sistema de versionamento (Git/GitHub), além de ser altamente otimizado para a linguagem do React Native. 

Figma — prototipação colaborativa de telas e fluxos (UI/UX). Escolhemos essa ferramenta por melhor captar as necessidades da nossa solução e permitir a colaboração visual de toda a equipe simultaneamente. 

draw.io (diagrams.net) / dbdiagram.io /Lucidchart — modelagem de fluxos/arquitetura e diagramas diversos. Utilizamos essas ferramentas para criar diagramas do aplicativo móvel e por permitir a colaboração visual de toda a equipe. 

WhatsApp e Microsoft Teams — comunicação síncrona/assíncrona para alinhamentos rápidos e reuniões.  

React Native — framework mobile que permite a criação de aplicativos nativos para iOS e Android com uma única base de código, otimizando tempo e recursos da equipe..
 
> **Possíveis Ferramentas que auxiliarão no gerenciamento**: 
> - [Slack](https://slack.com/)
> - [Github](https://github.com/)
