# Especificações do Projeto


## Personas

### 1. Tutor aposentado

**Nome:** Ricardo Menezes | **Idade:** 52 anos

#### Perfil

Ricardo é tutor do "Baleia", um labrador de 13 anos com displasia coxofemoral e problemas cardíacos. Seu tutor, que é  aposentado, dedica grande parte do seu dia aos cuidados do pet, pois o considera seu melhor amigo e companheiro de vida.

#### Motivações

- Monitorar rigorosamente a evolução dos sintomas cardíacos e a mobilidade do animal.

- Garantir que todas as medicações sejam administradas exatamente como o veterinário prescreveu, sem margem para erro.

- Ter um histórico documentado de todas as intercorrências para apresentar nas consultas quinzenais.

#### Desafios

- Dificuldade em gerenciar a complexidade de múltiplos remédios com horários variados.

- Ansiedade ao tentar identificar se uma alteração comportamental é um efeito colateral ou agravamento da doença.

- Medo de que, em uma emergência noturna, o veterinário de plantão não saiba todo o histórico complexo do Baleia.

### 2. Tutora multitarefa

**Nome:** Camila Rocha | **Idade:** 34 anos

#### Perfil

Gerente de Marketing em uma agência de publicidade, a  Camila é a tutora da "Luna", uma gatinha SRD muito ativa. A tutora é uma pessoa multitarefa, já que possui uma rotina profissional exaustiva, viaja a trabalho e precisa conciliar os cuidados da casa com uma agenda lotada de reuniões.

#### Motivações

- Automatizar lembretes de vacinas, vermífugos e antipulgas para não sobrecarregar sua memória.

- Ter um local centralizado onde possa confirmar rapidamente se a dose do dia já foi dada.

- Praticidade para agendar e organizar a saúde da Luna em poucos cliques.
  
#### Desafios

- Esquecimento constante de prazos de imunização devido ao excesso de tarefas.

- Perda recorrente da carteira de vacinação física e de recibos antigos de clínicas veterinárias.

- Dificuldade em manter a continuidade do tratamento quando precisa delegar o cuidado da gata a terceiros ou pet sitters.

### 3. Família viajante

**Nomes:** Fernanda e João Castro **Idade:** 29 e 31 anos

#### Perfil

Casal de nômades digitais,  tutores do "Zeus", um Border Collie que os acompanha em todas as trilhas e viagens, estão sempre cruzando fronteiras estaduais e frequentando novos ambientes com o pet.

#### Motivações

- Ter acesso imediato à carteira de vacinação digital em aeroportos, hotéis e postos de fiscalização.

- Garantir que a "Memória Clínica" do Zeus esteja disponível em qualquer cidade caso ele precise de atendimento urgente.

- Centralizar resultados de exames de sangue e laudos para evitar repetições desnecessárias de procedimentos em novas clínicas.

#### Desafios

- Insegurança ao frequentar novos veterinários que não conhecem o histórico de alergias do Zeus.

- Dificuldade em carregar pastas físicas de documentos durante as viagens.

- Risco de atrasar diagnósticos por falta de comunicação entre diferentes clínicas de diferentes regiões.

### 4. Médico veterinário rigoroso

**Nome:** Dr. Henrique Farias **Idade:** 42 anos

#### Perfil

Médico Veterinário especializado em clínica médica e cirurgia. Atende em um hospital de alta complexidade e preza pelo rigor técnico e pela medicina baseada em dados. É crítico em relação à automedicação feita por tutores.

#### Motivações

- Ter governança total sobre a prescrição médica, garantindo que o tutor não altere a dose ou frequência recomendada.

- Visualizar padrões de sintomas através do "Diário do Pet" preenchido pelo tutor para refinar diagnósticos preventivos.

- Acessar prontuários completos em segundos durante situações de emergência crítica.

#### Desafios

- Frustração com tutores que administram medicamentos de forma errada ou "de cabeça".

- Perda de tempo clínico tentando reconstruir o histórico do animal através de relatos vagos ou incompletos dos donos.

- Dificuldade em monitorar se o tratamento está sendo seguido corretamente fora do ambiente da clínica.
  
## Histórias de Usuários

Com base na análise das personas forma identificadas as seguintes histórias de usuários:

|EU COMO...          | QUERO/PRECISO ...                  |PARA ...                                |
|--------------------|------------------------------------|----------------------------------------|
|        Tutor       | criar, visualizar, editar e excluir uma conta no perfil de tutor| administrar os dados do meu pet |
|        Tutor       | criar, visualizar, editar e excluir o cadastro do meu pet (nome, foto, peso, microchip, idade, espécie e raça)| ter um prontuário central que conecte todos os outros módulos do app |
|        Tutor       | visualizar o histórico de vacinação e inserir os dados apenas no primeiro cadastro (ex.: vacinas já tomadas antes do uso do app)| começar o sistema com um histórico completo e evitar falhas de imunização |
|        Tutor       | marcar como administrada cada dose do medicamento prescrito| manter o acompanhamento diário do tratamento sem alterar a prescrição |
|        Tutor       | enviar, visualizar, atualizar e excluir documentos clínicos (exames, imagens, receitas)| centralizar tudo digitalmente e não perder informações importantes |
|        Tutor       | registrar e manter eventos médicos (consulta, cirurgia, internação) na linha do tempo| manter o histórico do pet completo e disponível em atendimentos futuros |
|        Tutor       | criar, visualizar, editar e excluir registros diários (vômitos, coceiras, alterações alimentares)| conseguir identificar padrões e levar observações estruturadas ao veterinário |
|        Tutor       | criar, visualizar, editar e excluir eventos de rotina (banho e tosa, cuidados recorrentes) com agendamento e recorrência automática| manter o bem-estar do pet organizado e não esquecer compromissos |
|        Tutor       | cadastrar, editar e remover contatos de referência (veterinário/clínica) e compartilhar/revogar o acesso ao perfil do pet| garantir acesso rápido em emergências mantendo o controle de privacidade |
|     Veterinário    | criar, visualizar, editar e excluir uma conta no perfil de veterinário| iniciar os acompanhamentos pelo aplicativo |
|     Veterinário    | visualizar os dados cadastrais do pet (nome, raça, idade, peso e microchip)| ter contexto clínico rápido durante consultas e emergências, sem alterar o cadastro |
|     Veterinário    | registrar, editar e remover vacinas aplicadas, informando tipo e data, com cálculo automático da próxima dose, alertas de reforço e upload de comprovantes| ter um histórico confiável e para que o tutor seja lembrado no momento certo |
|     Veterinário    | criar, editar e encerrar tratamentos definindo dose, frequência e duração, incluindo medicamentos recorrentes (antipulgas/ vermífugos) com controle automático de reaplicação| seguir o tratamento com precisão e com menos risco de erro |
|     Veterinário    | adicionar, consultar, editar e remover exames e arquivos do pet| ter uma base documental completa e evitar repetição de exames desnecessários |
|     Veterinário    | registrar diagnósticos e eventos clínicos na linha do tempo (consultas, cirurgias, internações)| consolidar a memória clínica e melhorar a tomada de decisão em retornos e emergências |
|     Veterinário    | visualizar as anotações do diário do pet| conseguir detectar padrões e gatilhos que apoiem diagnósticos e condutas preventivas, sem alterar registros do tutor |
|     Veterinário    | visualizar a agenda de rotina do pet| ter contexto sobre hábitos e cuidados, ajudando na orientação. clínica sem modificar a agenda do tutor |
|     Veterinário    | visualizar perfis de pets que foram compartilhados comigo| acessar rapidamente histórico, exames e tratamentos quando necessário, sem alterar permissões de compartilhamento |

## Modelagem do Processo de Negócio


# 1. Análise da Situação Atual

Atualmente, o controle da saúde dos pets é realizado, na maioria das vezes, de maneira manual e descentralizada. Muitos tutores utilizam carteiras físicas de vacinação, receitas impressas, anotações em papéis ou até aplicativos genéricos de lembrete que não possuem integração com médicos veterinários. 

Esse modelo acaba gerando diversos problemas no dia a dia. É comum ocorrer a perda de carteiras de vacinação e exames, além da dificuldade em controlar corretamente horários e duração de múltiplos medicamentos, principalmente em tratamentos mais complexos. Também há uma ausência de histórico estruturado, o que dificulta consultas futuras e pode comprometer a continuidade do cuidado. Outro ponto crítico é o risco de erro na administração de medicamentos, seja por esquecimento, confusão de horários ou até alteração inadequada da dose. Além disso, o compartilhamento de informações com veterinários nem sempre é simples ou rápido, o que pode atrasar diagnósticos e decisões clínicas. Como consequência, muitas vezes ocorre retrabalho por falta de um histórico consolidado e acessível. 

Do ponto de vista dos veterinários, o cenário também apresenta desafios significativos. Há perda de tempo na tentativa de reconstruir o histórico do animal durante a consulta, especialmente quando os relatos dos tutores são imprecisos ou incompletos. Também existe dificuldade em acompanhar se o tratamento está sendo seguido corretamente fora da clínica e em acessar rapidamente exames anteriores. Dessa forma, o processo atual pode ser considerado fragmentado, majoritariamente manual e sujeito a falhas humanas.

### Impacto e Possibilidades de Automação
A transição desse modelo manual para um fluxo digital revela grandes possibilidades de automação com alto impacto positivo. A automação do cálculo de datas para vacinas de reforço e o disparo de notificações automatizadas para os tutores eliminam a dependência da memória humana, reduzindo drasticamente o abandono vacinal. Além disso, a automação do vínculo entre a prescrição gerada pelo veterinário e o calendário do tutor impacta diretamente a adesão aos tratamentos, reduzindo o tempo administrativo da clínica e mitigando os riscos de superdosagem ou esquecimento.

---

## 2. Modelagem da Situação Atual (AS-IS)

Para ilustrar os gargalos descritos, foram modelados os processos atuais (AS-IS) em BPMN, demonstrando as ineficiências na gestão de dados físicos.

### Processo 1 AS-IS: Atendimento Clínico Tradicional
Este processo evidencia a dependência de documentos físicos e da memória do tutor. O fluxo se inicia com o tutor buscando a carteira de vacinação ou exames físicos em casa. Caso não encontre, ele é obrigado a tentar recordar o histórico médico de memória. Ao chegar na clínica, o tutor repassa essas informações fragmentadas ao veterinário, que precisa gastar o tempo da consulta tentando reconstruir a linha do tempo do paciente antes de iniciar o exame clínico.

<img width="2280" height="1029" alt="Captura de tela 2026-04-02 145405" src="https://github.com/user-attachments/assets/21dfe965-fca8-4f0f-a26e-40b4f72df685" />



### Processo 2 AS-IS: Prescrição e Tratamento Tradicional
Este fluxo demonstra o risco de falha na continuidade do cuidado. Após o atendimento, o veterinário preenche uma receita em papel e a entrega ao tutor, além de anotar os dados na ficha física da clínica. O tutor recebe a via física e precisa criar alarmes manuais no celular ou tentar memorizar os horários das medicações. Caso ocorra a perda da receita ou o esquecimento de configurar os alertas, o processo culmina em um evento de falha (atraso ou omissão de doses), comprometendo a saúde do pet.

<img width="2338" height="1135" alt="Captura de tela 2026-04-02 150147" src="https://github.com/user-attachments/assets/8bc14463-fe17-4fcb-81fc-71c33510292d" />



---

## 3. Descrição Geral da Proposta

Diante desse cenário, a proposta do Prontuário Pet Inteligente é desenvolver um aplicativo mobile com o objetivo de centralizar todas as informações clínicas do pet em um único ambiente digital seguro e organizado. A ideia é oferecer uma solução prática tanto para tutores quanto para veterinários, permitindo o gerenciamento completo da saúde do animal por meio de funcionalidades integradas.

O sistema busca unir informações que hoje estão dispersas, tornando o acompanhamento mais eficiente, seguro e acessível. A solução proposta contribui diretamente para a melhoria do cuidado animal, trazendo benefícios como a redução de erros na administração de medicamentos, melhoria na comunicação entre tutor e veterinário, e a organização da memória clínica do pet em uma linha do tempo estruturada.

### Potencialidades e Oportunidades de Melhoria (Fundamentação)
Segundo dados do mercado pet brasileiro, o país possui uma das maiores populações de animais de estimação do mundo, o que exige uma rápida profissionalização do cuidado. Academicamente, a literatura e as referências mercadológicas atuais sobre Transformação Digital em Saúde e o uso de Prontuários Eletrônicos do Paciente (PEP) demonstram que a adoção de sistemas integrados reduz erros de prescrição e melhora substancialmente a continuidade do tratamento. O Prontuário Pet Inteligente aplica esses mesmos conceitos validados na medicina humana para o contexto veterinário, preenchendo uma lacuna latente de mercado e promovendo a saúde preventiva.

---

## 4. Modelagem da Situação Futura (TO-BE)

Para viabilizar a proposta e mitigar os problemas do modelo AS-IS, foram modelados os processos futuros (TO-BE) utilizando a notação BPMN, demonstrando a interação direta e automatizada entre o Tutor, o Sistema e o Veterinário.

### Processo 1 TO-BE: Atendimento Pet Inteligente
Este processo descreve o fluxo digital de autorização e acesso seguro ao histórico do animal. O fluxo é iniciado pelo Tutor, que solicita a geração de um link de acesso no aplicativo. O sistema então gera e envia um link com um código temporário. Ao receber o link, o Veterinário tenta realizar o acesso, passando por um gateway de validação do sistema. Se válido, o veterinário é direcionado para a visualização do perfil, podendo consultar o histórico de saúde completo e imediato do pet para dar andamento ao atendimento, eliminando a dependência de documentos físicos.

 <img width="1564" height="966" alt="image" src="https://github.com/user-attachments/assets/cc23f3d1-05e8-4336-bfcb-840959e6df37" />


### Processo 2 TO-BE: Registro de Atendimento e Prescrição
Este processo ilustra o fluxo de digitalização do tratamento. O Veterinário realiza a consulta e, a partir do diagnóstico, prescreve a medicação e os tratamentos diretamente no sistema. Neste momento, o Sistema assume o fluxo em *background*, armazenando os dados e enviando alertas automáticos sobre o novo tratamento. Paralelamente, o Tutor recebe a notificação estruturada das dosagens e horários, permitindo que ele apenas realize a rotina de medicação e marque no sistema cada dose administrada, fechando o ciclo de acompanhamento com total rastreabilidade.

<img width="2146" height="964" alt="image" src="https://github.com/user-attachments/assets/da5b70cd-e42e-48b5-b8d7-cfb282f23963" />


## Indicadores de Desempenho

<img width="1312" height="658" alt="Indicadores de desempenho" src="https://github.com/user-attachments/assets/bf4733ac-ad7f-4184-b82f-e7d03cd1c750" />

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto. Para determinar a prioridade de requisitos, aplicar uma técnica de priorização de requisitos e detalhar como a técnica foi aplicada.

### Requisitos Funcionais

| ID | Descrição | Prioridade |
| :--- | :--- | :---: |
| **RF-01** | O sistema deve permitir que os tutores cadastrem, edite e delete seus pets, incluindo informações como nome, espécie, raça, idade e histórico médico simplificado. | ALTA |
| **RF-02** | O sistema deve permitir o registro, edição e exclusão de vacinas aplicadas e agendadas, incluindo informações como tipo de vacina, data de aplicação e próximas doses. Deve também possibilitar o acompanhamento do histórico vacinal e o controle de vacinas futuras. | BAIXA |
| **RF-03** | O sistema deve permitir o registro, edição e exclusão de prescrições de tratamentos contínuos, incluindo informações como medicamento, dosagem e frequência. Além disso, o tutor deve poder registrar a administração de cada dose, possibilitando o acompanhamento do cumprimento do tratamento ao longo do tempo. | BAIXA |
| **RF-04** |O sistema deve oferecer uma linha do tempo de saúde do pet, onde os tutores podem registrar e acompanhar eventos clínicos, incluindo upload de resultados de exames, imagens e laudos médicos. Cada registro poderá ser criado, visualizado, editado e excluído, permitindo ao tutor manter as informações sempre atualizadas e organizadas ao longo do tempo. | MÉDIA |
| **RF-05** | O sistema deve permitir que os tutores registrem, editem e excluam sintomas diários ou ocorrências anormais do pet, possibilitando a criação de um diário de saúde organizado cronologicamente. | MÉDIA |
| **RF-06** | O sistema deve permitir que o tutor compartilhe o perfil do seu pet com um veterinário, concedendo acesso às informações clínicas (histórico, medicamentos e vacinas), com possibilidade de revogação do acesso a qualquer momento. | ALTA |
| **RF-07** | O sistema deve gerenciar autenticação de usuários e permissões de acesso aos dados dos pets. | ALTA |
| **RF-08** | O sistema deve oferecer uma agenda em formato de calendário, permitindo que o tutor registre e organize os compromissos do pet, como vacinas, consultas, exames, banho e tosa (petshop), entre outros. A agenda deve permitir o gerenciamento completo dos compromissos, possibilitando criar, visualizar, editar e excluir eventos, garantindo organização e acompanhamento das rotinas do pet. |BAIXA|


### Requisitos não Funcionais

| ID     | Descrição do Requisito não Funcional | Prioridade |
|--------|------------------------|------------|
| RNF-01 | O sistema deve ser compatível com as versões Android 10 ou superior e iOS 15 ou superior. | ALTA |
| RNF-02 | O sistema deve garantir uma disponibilidade de 99,9% (tempo de atividade), com exceção de períodos de manutenção programada. | ALTA |
| RNF-03 | O tempo de carregamento das telas e as transições entre elas devem ocorrer em até 2 segundos. | MÉDIA |
| RNF-04 | O sistema deve permitir que o usuário escolha entre os temas claro e escuro (Dark Mode) e ajuste o tamanho da fonte, visando o conforto visual e a customização pessoal. | BAIXA |
| RNF-05 | O sistema deve proteger os dados dos usuários por meio de criptografia, uso de protocolo seguro (TLS) na transmissão de informações e autenticação multifator (MFA), garantindo conformidade com a LGPD. | BAIXA 

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre letivo  |
|02| O sistema deve ser desenvolvido exclusivamente pelos integrantes do grupo         |
|03| O projeto deve ser desenvolvido com ferramentas e tecnologias gratuitas         |

## Diagrama de Casos de Uso

![Diagrama de caso de uso](img/diagrama_de_caso_de_uso.png)

# Matriz de Rastreabilidade

A matriz de rastreabilidade é uma ferramenta usada para facilitar a visualização dos relacionamentos entre requisitos e outros artefatos ou objetos, permitindo a rastreabilidade entre os requisitos e os objetivos de negócio. A matriz a seguir contempla todos os elementos relevantes que fazem parte do sistema, cruzando os Requisitos Funcionais (RF), os Requisitos Não Funcionais (RNF) e as Histórias de Usuários.

## 1. Codificação das Histórias de Usuário

Para fins de rastreabilidade, as Histórias de Usuários foram codificadas conforme os perfis:

HU-01 a HU-09: Histórias do perfil Tutor (ex: criar cadastro, visualizar, compartilhar perfil).

HU- 10 a HU-18: Histórias do perfil Veterinário (ex: visualizar dados, tratamentos particulares, registrar na linha do tempo).

## 2. Tabela de Rastreabilidade (Relacionamentos)

Esta tabela rastreia cada requisito funcional até a história do usuário que o originou e indica quais restrições e requisitos não funcionais se aplicam a ele.


| ID | RF-01 | RF-02 | RF-03 | RF-04 | RF-05 | RF-06 | RF-07 | RF-08 | RNF-01 | RNF-02 | RNF-03 | RNF-04 | RNF-05 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **HS-01** | | | | | | | X | | X | X | | | X |
| **HS-02** | X | | | | | | | | X | | X | | |
| **HS-03** | | X | | | | | | | X | | | | |
| **HS-04** | | | X | | | | | | X | | | | |
| **HS-05** | | | | X | | | | | | X | X | | X |
| **HS-06** | | | | X | | | | | X | | X | | |
| **HS-07** | | | | | X | | | | X | | | | |
| **HS-08** | | | | | | | | X | X | | | | |
| **HS-09** | | | | | | X | | | X | | | | X |
| **HS-10** | | | | | | | X | | X | X | | | X |
| **HS-11** | X | | | | | | | | X | | X | | |
| **HS-12** | | X | | | | | | | X | | | | |
| **HS-13** | | | X | | | | | | X | | | | |
| **HS-14** | | | | X | | | | | | X | X | | X |
| **HS-15** | | | | X | | | | | X | | X | | |
| **HS-16** | | | | | X | | | | X | | | | |
| **HS-17** | | | | | | | | X | X | | | | |
| **HS-18** | | | | | | X | | | X | | | | X |



# Gerenciamento de Projeto

De acordo com o PMBoK v6 as dez áreas que constituem os pilares para gerenciar projetos, e que caracterizam a multidisciplinaridade envolvida, são: Integração, Escopo, Cronograma (Tempo), Custos, Qualidade, Recursos, Comunicações, Riscos, Aquisições, Partes Interessadas. Para desenvolver projetos um profissional deve se preocupar em gerenciar todas essas dez áreas. Elas se complementam e se relacionam, de tal forma que não se deve apenas examinar uma área de forma estanque. É preciso considerar, por exemplo, que as áreas de Escopo, Cronograma e Custos estão muito relacionadas. Assim, se eu amplio o escopo de um projeto eu posso afetar seu cronograma e seus custos.

## Gerenciamento de Tempo

Desenvolvemos um gráfico de Gantt no Excel para gerenciar o tempo do projeto. A ferramenta permite acompanhar o progresso das etapas por meio de um código de cores que indica o status das atividades, facilitando o monitoramento do cronograma e garantindo o cumprimento dos prazos ao longo dos 5 meses do projeto.

Para melhor visualização, acesse o arquivo no Google Drive:
https://drive.google.com/file/d/1O5zS_F5lt8hF-45OsiySoVGb_3zT4uTD/view?usp=sharing

### Visualização do Diagrama de Gantt
![Gráfico de Gantt](img/02-grafico-gantt.png)

## Gerenciamento de Equipe

O gerenciamento adequado de tarefas contribuirá para que o projeto alcance altos níveis de produtividade. Por isso, é fundamental que ocorra a gestão de tarefas e de pessoas, de modo que os times envolvidos no projeto possam ser facilmente gerenciados.

<img width="1788" height="408" alt="image" src="https://github.com/user-attachments/assets/82bd7cd6-6573-4983-9fb0-2583ed5b427a" />

## Gestão de Orçamento

Para um projeto com esse nível de governança de dados e perfis distintos, estimamos um cronograma de 20 semanas (aprox. 5 meses), considerando uma squad

![Orçamento](img/orcamento.png)
