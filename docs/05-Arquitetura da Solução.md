# Arquitetura da Solução

## Diagrama de Classes

O diagrama de classes ilustra graficamente como será a estrutura do software, e como cada uma das classes da sua estrutura estarão interligadas. Essas classes servem de modelo para materializar os objetos que executarão na memória.
<img width="2231" height="1561" alt="Petlife-Diagrama de Classes drawio (2)" src="https://github.com/user-attachments/assets/a6328a01-476c-48b5-8a38-3976635b9d1f" />



## Modelo ER

O Modelo ER representa através de um diagrama como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa.

![Modelo ER](img/DiagramaEntidadeRelacionamento.png)

## Esquema Relacional

![Esquema Relacional](img/esquema_relacional.png)

## Modelo Físico

Entregar um arquivo banco.sql contendo os scripts de criação das tabelas do banco de dados. Este arquivo deverá ser incluído dentro da pasta src\bd.

## Tecnologias Utilizadas

As ferramentas adotadas no desenvolvimento do PetLife foram selecionadas por oferecerem integração fluida, colaboração contínua, acesso gratuito e compatibilidade direta com práticas ágeis. Cada uma desempenha um papel estratégico dentro do fluxo de trabalho:

**GitHub** — versionamento do código-fonte, Projects (Kanban) / quadro de gestão de tarefas e Pull Requests para revisão, garantindo total rastreabilidade entre o desenvolvimento e os requisitos.

**Visual Studio Code (VS Code)** — esse editor de código foi selecionado por possuir uma integração nativa e fluida com o sistema de versionamento (Git/GitHub), além de ser altamente otimizado para a linguagem do React Native.

**Figma** — prototipação colaborativa de telas e fluxos (UI/UX). Escolhemos essa ferramenta por melhor captar as necessidades da nossa solução e permitir a colaboração visual de toda a equipe simultaneamente.

**draw.io (diagrams.net) / dbdiagram.io /Lucidchart** — modelagem de fluxos/arquitetura e diagramas diversos. Utilizamos essas ferramentas para criar diagramas do aplicativo móvel e por permitir a colaboração visual de toda a equipe.

**WhatsApp e Microsoft Teams** — comunicação síncrona/assíncrona para alinhamentos rápidos e reuniões.

**React Native** — framework mobile que permite a criação de aplicativos nativos para iOS e Android com uma única base de código, otimizando tempo e recursos da equipe.

**Linguagem utilizada** - Typescript.

## Hospedagem

Explique como a hospedagem e o lançamento da plataforma foi feita.

> **Links Úteis**:
>
> - [Website com GitHub Pages](https://pages.github.com/)
> - [Programação colaborativa com Repl.it](https://repl.it/)
> - [Getting Started with Heroku](https://devcenter.heroku.com/start)
> - [Publicando Seu Site No Heroku](http://pythonclub.com.br/publicando-seu-hello-world-no-heroku.html)

## Qualidade de Software

A qualidade de software está relacionada ao conjunto de atributos que permitem avaliar se uma aplicação atende, de forma adequada, às necessidades dos usuários e demais interessados no projeto. No desenvolvimento do PetLife, aplicativo voltado ao registro e acompanhamento da saúde dos animais, foram consideradas características da norma internacional ISO/IEC 25010, que apresenta critérios importantes para a construção de sistemas seguros, eficientes, confiáveis e de fácil utilização.

Com base nessa norma, foram selecionadas algumas características e subcaracterísticas consideradas essenciais para garantir uma boa experiência de uso e assegurar que o aplicativo cumpra sua proposta. A seguir, são apresentadas essas características e suas justificativas.

### 1. Funcionalidade

**Adequação funcional:** O PetLife deve disponibilizar recursos compatíveis com as necessidades dos tutores e veterinários, permitindo o cadastro de pets, o acompanhamento de informações clínicas, o controle de vacinas, medicamentos, consultas e demais registros de saúde.

**Precisão:** As informações registradas no aplicativo, como datas de vacinação, horários de medicação, consultas e eventos médicos, devem ser armazenadas e exibidas corretamente, evitando inconsistências que possam comprometer o acompanhamento do animal.

**Segurança:** Por lidar com dados pessoais dos usuários e informações sensíveis sobre a saúde dos pets, o sistema deve proteger os dados contra acessos indevidos, vazamentos e alterações não autorizadas.

### 2. Confiabilidade

**Maturidade:** O PetLife deve passar por testes adequados para reduzir a ocorrência de falhas durante o uso, garantindo maior estabilidade nas principais funcionalidades do sistema.

**Disponibilidade:** O aplicativo deve estar acessível sempre que o usuário precisar consultar ou registrar informações importantes sobre o pet, principalmente em situações relacionadas a tratamentos, vacinas ou consultas.

**Tolerância a falhas:** Caso ocorram erros ou interrupções, o sistema deve ser capaz de lidar com essas situações de forma controlada, reduzindo impactos ao usuário e evitando a perda de informações importantes.

### 3. Usabilidade

**Apreensibilidade:** A interface do PetLife deve ser simples e intuitiva, permitindo que usuários com diferentes níveis de familiaridade com tecnologia consigam aprender a utilizar o aplicativo com facilidade.

**Operacionalidade:** As interações dentro do aplicativo devem ser objetivas e fluidas, facilitando tarefas como cadastrar um pet, registrar uma vacina, anexar documentos ou consultar o histórico de saúde do animal.

**Acessibilidade:** O sistema deve considerar boas práticas de acessibilidade digital, permitindo que pessoas com diferentes necessidades consigam utilizar o aplicativo de forma adequada.

### 4. Eficiência de Desempenho

**Tempo de resposta:** O PetLife deve apresentar respostas rápidas durante a navegação e execução das funcionalidades, evitando lentidão no carregamento de telas, registros e consultas de informações.

**Utilização de recursos:** A aplicação deve ser otimizada para consumir os recursos do dispositivo de maneira equilibrada, evitando uso excessivo de memória, processamento ou bateria.

### 5. Manutenibilidade

**Modularidade:** A estrutura do sistema deve ser organizada em partes bem definidas, facilitando a manutenção e a evolução das funcionalidades sem afetar indevidamente outras áreas da aplicação.

**Reusabilidade:** Componentes, telas, funções e regras de negócio devem ser desenvolvidos de forma reutilizável, contribuindo para a expansão futura do aplicativo.

**Analisabilidade:** O sistema deve permitir a identificação e análise de falhas com facilidade, tornando o processo de correção de erros mais rápido e eficiente.

### 6. Portabilidade

**Adaptabilidade:** O PetLife deve funcionar adequadamente em diferentes dispositivos móveis, mantendo uma experiência consistente para os usuários.

**Instalabilidade:** A instalação e atualização do aplicativo devem ocorrer de forma simples, reduzindo dificuldades para o usuário final.

## Métricas para Avaliação da Qualidade

Para verificar se as características de qualidade estão sendo atendidas, algumas métricas podem ser utilizadas ao longo do desenvolvimento e da utilização do PetLife:

**Índice de satisfação do usuário:** Avaliação obtida por meio de feedbacks, questionários e comentários dos usuários sobre a experiência com o aplicativo.

**Taxa de erros funcionais e falhas:** Mede a frequência de erros encontrados nas funcionalidades principais do sistema.

**Tempo médio de resposta:** Verifica o tempo necessário para carregar telas, salvar registros e consultar informações.

**Tempo médio entre falhas:** Avalia a estabilidade do aplicativo durante o uso contínuo.

**Índice de usabilidade:** Pode ser medido por meio de testes com usuários, observando a facilidade de navegação e execução das tarefas.

**Número de incidentes de segurança:** Registra ocorrências relacionadas a acessos indevidos, vulnerabilidades ou falhas de proteção dos dados.

**Tempo médio de recuperação:** Mede o tempo necessário para o sistema voltar ao funcionamento normal após uma falha.

**Consumo de recursos:** Acompanha o uso de memória, processamento e bateria durante a execução do aplicativo.

**Taxa de acessibilidade:** Avalia o nível de conformidade do aplicativo com boas práticas e diretrizes de acessibilidade digital.

Com a adoção dessas características e métricas, o PetLife busca manter um bom padrão de qualidade, oferecendo aos tutores e veterinários uma ferramenta confiável, segura e eficiente para o acompanhamento da saúde dos animais.


