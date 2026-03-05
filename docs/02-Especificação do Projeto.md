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

### Análise da Situação Atual

Atualmente, o controle da saúde dos pets é realizado, na maioria das vezes, de maneira manual e descentralizada. Muitos tutores utilizam carteiras físicas de vacinação, receitas impressas, anotações em papéis ou até aplicativos genéricos de lembrete que não possuem integração com médicos veterinários. 

Esse modelo acaba gerando diversos problemas no dia a dia. É comum ocorrer a perda de carteiras de vacinação e exames, além da dificuldade em controlar corretamente horários e duração de múltiplos medicamentos, principalmente em tratamentos mais complexos. Também há uma ausência de histórico estruturado, o que dificulta consultas futuras e pode comprometer a continuidade do cuidado. 

Outro ponto crítico é o risco de erro na administração de medicamentos, seja por esquecimento, confusão de horários ou até alteração inadequada da dose. Além disso, o compartilhamento de informações com veterinários nem sempre é simples ou rápido, o que pode atrasar diagnósticos e decisões clínicas. Como consequência, muitas vezes ocorre retrabalho por falta de um histórico consolidado e acessível. 

Do ponto de vista dos veterinários, o cenário também apresenta desafios significativos. Há perda de tempo na tentativa de reconstruir o histórico do animal durante a consulta, especialmente quando os relatos dos tutores são imprecisos ou incompletos. Também existe dificuldade em acompanhar se o tratamento está sendo seguido corretamente fora da clínica e em acessar rapidamente exames anteriores. 

Dessa forma, o processo atual pode ser considerado fragmentado, majoritariamente manual e sujeito a falhas humanas. 

### Descrição Geral da Proposta

Diante desse cenário, a proposta do Prontuário Pet Inteligente é desenvolver um aplicativo mobile , com o objetivo de centralizar todas as informações clínicas do pet em um único ambiente digital seguro e organizado. 

A ideia é oferecer uma solução prática tanto para tutores quanto para veterinários, permitindo o gerenciamento completo da saúde do animal por meio de funcionalidades como: 

Cadastro de múltiplos pets 

Registro de vacinas com cálculo automático das próximas doses de reforço 

Prescrição digital de medicamentos realizada pelo veterinário; 

Confirmação de administração das doses pelo tutor; 

Diário clínico organizado em linha do tempo; 

Upload e armazenamento digital de exames e documentos; 

Compartilhamento controlado do perfil do pet com veterinários; 

Envio de notificações automáticas para lembretes importantes; 


O sistema busca integrar informações que hoje estão dispersas, tornando o acompanhamento mais eficiente, seguro e acessível. 


A solução proposta contribui diretamente para a melhoria do cuidado animal, trazendo benefícios como: 

Redução de erros na administração de medicamentos; 

Melhoria na comunicação entre tutor e veterinário; 

Aumento da segurança clínica por meio de dados organizados e rastreáveis; 

Organização da memória clínica do pet em uma linha do tempo estruturada;

Prevenção de doenças, graças a alertas automáticos de vacinas e tratamentos; 

Com isso, o Prontuário Pet Inteligente se posiciona como uma ferramenta de apoio à saúde preventiva e ao acompanhamento contínuo dos pets, promovendo mais segurança, organização e eficiência no cuidado animal. 

### Processo 1 – Atendimento Pet Inteligente

<img width="2068" height="1020" alt="image" src="https://github.com/user-attachments/assets/2780df0c-e740-442e-822d-a5e188eb0238" />


### Processo 2 – Registro de Atendimento e Precrição


<img width="2156" height="978" alt="image" src="https://github.com/user-attachments/assets/a322974d-4f45-4aba-9f55-f0c1e2e6df17" />


## Indicadores de Desempenho

<img width="1312" height="658" alt="Indicadores de desempenho" src="https://github.com/user-attachments/assets/bf4733ac-ad7f-4184-b82f-e7d03cd1c750" />

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto. Para determinar a prioridade de requisitos, aplicar uma técnica de priorização de requisitos e detalhar como a técnica foi aplicada.

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade |
|------|-----------------------------------------|----|
|RF-001| Permitir que o usuário cadastre tarefas | ALTA |
|RF-002| Emitir um relatório de tarefas no mês   | MÉDIA |

### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
|RNF-01| O sistema deve permitir que o Tutor cadastre múltiplos pets, informando nome, espécie, raça, data de nascimento (ou idade aproximada), peso e número do microchip.  | ALTA |
|RNF-02| O sistema deve permitir o upload e a edição de uma foto de perfil para cada pet.  |  BAIXA |
|RNF-03| O sistema deve permitir que o Veterinário visualize os dados do pet.  |  BAIXA |
|RNF-04| O sistema deve permitir que o Veterinário registre aplicações de vacinas, incluindo tipo, data de aplicação e lote/comprovante (upload de imagem).  | MÉDIA |
|RNF-05| O sistema deve calcular automaticamente a data da próxima dose de reforço com base no tipo de vacina e data de aplicação.  |  MÉDIA |
|RNF-06| O sistema deve permitir que o Veterinário prescreva medicamentos, definindo obrigatoriamente: dosagem, unidade (mg, ml, gotas), frequência (intervalo de horas) e duração do tratamento.  |  ALTA |
|RNF-07| O sistema deve impedir que o Tutor altere a posologia ou a duração de um medicamento cadastrado pelo Veterinário.  |  ALTA |
|RNF-08| O sistema deve permitir que o Tutor registre o "check" (confirmação) de administração de cada dose de medicamento.  |  MÉDIA |
|RNF-09| O sistema deve permitir que o Tutor gere um convite ou link de acesso temporário/permanente para um Veterinário específico.  | ALTA |
|RNF-10| O sistema deve permitir que o Tutor revogue o acesso de um Veterinário a qualquer momento.  |  BAIXA |
|RNF-11| O sistema deve garantir que o Veterinário só visualize os dados dos pets que foram explicitamente compartilhados com seu perfil profissional.  |  ALTA |
|RNF-12| O sistema deve consolidar em uma "Linha do Tempo" cronológica todos os eventos (Consultas, Cirurgias, Vacinas e Internações).  |  MÉDIA |
|RNF-13| O sistema deve permitir o upload de arquivos de exames (PDF, JPG, PNG) tanto pelo Tutor quanto pelo Veterinário.   |  MÉDIA |
|RNF-14| O sistema deve permitir a categorização de exames (Laboratorial, Imagem, Laudo) para facilitar a busca filtrada.   |  BAIXA |
|RNF-15| O sistema deve permitir que o Tutor registre ocorrências diárias (vômitos, coceiras, apetite) com campo de observação e marcação de horário.   |  MÉDIA |
|RNF-16| O sistema deve permitir que o Tutor agende eventos de rotina (Banho, Tosa) com opção de recorrência semanal ou mensal.   |  BAIXA |
|RNF-17| O sistema deve disparar notificações Push no smartphone do Tutor para lembretes de medicamentos, vacinas próximas e eventos de rotina. .  | ALTA |
|RNF-18|O sistema deve permitir que o Tutor e o Veterinário façam cadastro na aplicação e realizem login.   | ALTA |

Com base nas Histórias de Usuário, enumere os requisitos da sua solução. Classifique esses requisitos em dois grupos:

- [Requisitos Funcionais
 (RF)](https://pt.wikipedia.org/wiki/Requisito_funcional):
 correspondem a uma funcionalidade que deve estar presente na
  plataforma (ex: cadastro de usuário).
- [Requisitos Não Funcionais
  (RNF)](https://pt.wikipedia.org/wiki/Requisito_n%C3%A3o_funcional):
  correspondem a uma característica técnica, seja de usabilidade,
  desempenho, confiabilidade, segurança ou outro (ex: suporte a
  dispositivos iOS e Android).
Lembre-se que cada requisito deve corresponder à uma e somente uma
característica alvo da sua solução. Além disso, certifique-se de que
todos os aspectos capturados nas Histórias de Usuário foram cobertos.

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

| ID    | Descrição Curta do Requisito | Origem (HU) | RNFs  |
|-------|------------------------------|-------------|--------------------------------|
| RF-01 | Cadastro de múltiplos animais de estimação | HU-02 (Tutor) | RNF-01, RNF-03  |
| RF-02 | Upload e edição de foto do pet | HU-02 (Tutor) | RNF-02 |
| RF-03 | Visualização de dados pelo Vet (sem edição) | HU-11 (Veterinário) | RNF-03 |
| RF-04 | Registro de vacinas | HU-03 (Tutor), HU-12 (Veterinário) | RNF-01 |
| RF-05 | Cálculo automático da próxima dose | HU-03 (Tutor), HU-12 (Veterinário) | RNF-02|
| RF-06 | Prescrição de medicamentos (dose/frequência) | HU-13 (Veterinário) | RNF-01|
| RF-07 | Bloqueio de alteração de posologia pelo Tutor | HU-13 (Veterinário) | RNF-03 |
| RF-08 | "Check" (confirmação) de medicação | HU-04 (Tutor) | RNF-02 |
| RF-09 | Gerar convite/link de compartilhamento | HU-09 (Tutor) | RNF-03 |
| RF-10 | Revogar acesso do Veterinário | HU-09 (Tutor) | RNF-03|
| RF-11 | Vet só visualiza perfis compartilhados | HU-18 (Veterinário) | RNF-03 |
| RF-12 | Linha do Tempo cronológica de eventos | HU-06 (Tutor), HU-15 (Veterinário) | RNF-02|
| RF-13 | Upload de arquivos de exames | HU-05 (Tutor), HU-14 (Veterinário) | RNF-03|
| RF-14 | Categorização de exames (filtros) | HU-05 (Tutor), HU-14 (Veterinário) | RNF-02|
| RF-15 | Registro no Diário (vômitos, coceiras) | HU-07 (Tutor) | RNF-01 |
| RF-16 | Agenda de rotina (Banho, Tosa) com recorrência | HU-08 (Tutor), HU-17 (Veterinário) | RNF-01 |
| RF-17 | Notificações Push para alertas (vacinas/agenda) | HU-03, HU-04, HU-08 (Tutor) | RNF-01 |
| RF-18 | Cadastro e login na aplicação por Tutores e Vets | HU-01 (Tutor), HU-10 (Veterinário) | RNF-01, RNF-03 |

# Gerenciamento de Projeto

De acordo com o PMBoK v6 as dez áreas que constituem os pilares para gerenciar projetos, e que caracterizam a multidisciplinaridade envolvida, são: Integração, Escopo, Cronograma (Tempo), Custos, Qualidade, Recursos, Comunicações, Riscos, Aquisições, Partes Interessadas. Para desenvolver projetos um profissional deve se preocupar em gerenciar todas essas dez áreas. Elas se complementam e se relacionam, de tal forma que não se deve apenas examinar uma área de forma estanque. É preciso considerar, por exemplo, que as áreas de Escopo, Cronograma e Custos estão muito relacionadas. Assim, se eu amplio o escopo de um projeto eu posso afetar seu cronograma e seus custos.

## Gerenciamento de Tempo

Com diagramas bem organizados que permitem gerenciar o tempo nos projetos, o gerente de projetos agenda e coordena tarefas dentro de um projeto para estimar o tempo necessário de conclusão.

![Diagrama de rede simplificado notação francesa (método francês)](img/02-diagrama-rede-simplificado.png)

O gráfico de Gantt ou diagrama de Gantt também é uma ferramenta visual utilizada para controlar e gerenciar o cronograma de atividades de um projeto. Com ele, é possível listar tudo que precisa ser feito para colocar o projeto em prática, dividir em atividades e estimar o tempo necessário para executá-las.

![Gráfico de Gantt](img/02-grafico-gantt.png)

## Gerenciamento de Equipe

O gerenciamento adequado de tarefas contribuirá para que o projeto alcance altos níveis de produtividade. Por isso, é fundamental que ocorra a gestão de tarefas e de pessoas, de modo que os times envolvidos no projeto possam ser facilmente gerenciados.

<img width="1788" height="408" alt="image" src="https://github.com/user-attachments/assets/82bd7cd6-6573-4983-9fb0-2583ed5b427a" />

## Gestão de Orçamento

Para um projeto com esse nível de governança de dados e perfis distintos, estimamos um cronograma de 20 semanas (aprox. 5 meses), considerando uma squad

![Orçamento](img/orcamento.png)
