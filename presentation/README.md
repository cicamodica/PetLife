# Apresentação da Solução

### Desenvolvimento da ideia

Desenvolver essa solução foi importante porque o cuidado com a saúde dos pets exige organização, segurança e acesso rápido às informações. Hoje, muitos tutores têm dados espalhados entre carteiras de vacinação, exames, receitas e anotações, o que dificulta o acompanhamento correto do animal. Com o aplicativo, essas informações ficam reunidas em um único lugar, facilitando o controle de vacinas, tratamentos e histórico clínico. Além disso, a solução melhora a segurança dos atendimentos, pois permite que o veterinário tenha acesso a dados mais completos e confiáveis. Em situações de emergência, isso faz diferença, já que decisões podem ser tomadas com mais agilidade e precisão, contribuindo diretamente para o bem-estar do pet. 

### Documentação de Contexto

Aqui desenvolvemos os principais problemas identificados no cuidado com a saúde dos pets e como o aplicativo propõe soluções para cada um deles. O primeiro problema é a fragmentação dos dados clínicos, já que informações como exames, consultas e registros importantes ficam espalhadas. Para resolver isso, o sistema oferece um histórico clínico centralizado. Também existe a vulnerabilidade imunológica, causada por esquecimentos ou falta de controle das vacinas, e por isso o aplicativo conta com gerenciamento de vacinas. Outro ponto é a dificuldade de acompanhar a rotina do animal, solucionada pelo diário pet. Além disso, em situações de mobilidade, como viagens ou emergências, o compartilhamento de perfil permite que outro veterinário acesse rapidamente os dados. Por fim, a ameaça da automedicação é reduzida com a gestão segura de medicamentos. 

### Especificações do projeto

A especificação do projeto foi construída a partir de diferentes personas, representando os principais usuários do aplicativo: tutores com pets idosos, tutores com rotina corrida, famílias que viajam com seus animais e médicos veterinários. Cada perfil trouxe necessidades específicas, como controlar medicamentos, organizar vacinas, centralizar exames, registrar sintomas e garantir acesso rápido ao histórico clínico em emergências. A partir dessas personas, foram definidas as histórias de usuário, separando as ações de tutores e veterinários dentro do sistema. O tutor pode cadastrar o pet, acompanhar alertas, registrar sintomas, organizar documentos e compartilhar o perfil do animal. Já o veterinário pode registrar vacinas, prescrever medicamentos, adicionar diagnósticos e consultar o histórico completo. Dessa forma, a especificação garante que o aplicativo seja útil, seguro e alinhado às necessidades reais dos usuários. 

### Arquitetura da solução

A arquitetura de software do Petlife segue uma organização cliente-servidor, na qual o aplicativo mobile é responsável pela interface e interação com o usuário, enquanto os dados da aplicação são estruturados e persistidos em um banco de dados relacional. A modelagem do sistema é centrada na entidade Pet, que se relaciona com tutores, veterinários, vacinas, tratamentos, documentos, eventos médicos, eventos de rotina e diário do pet.

O sistema utiliza uma separação lógica entre usuários, perfis de acesso e dados clínicos dos animais. O usuário pode assumir o papel de tutor ou veterinário, sendo que o tutor é responsável pelo cadastro e acompanhamento do pet, enquanto o veterinário pode prescrever tratamentos, registrar informações médicas e acompanhar os animais mediante compartilhamento de acesso. A entidade de compartilhamento funciona como mecanismo de controle entre tutor, veterinário e pet.

A estrutura relacional do banco organiza essas informações em tabelas específicas, como usuários, pets, tratamentos, doses administradas, vacinas, documentos, eventos médicos, eventos de rotina, diário do pet e compartilhamentos. Dessa forma, a arquitetura favorece a organização dos dados, a rastreabilidade das informações do animal e a separação das responsabilidades entre os diferentes perfis do sistema.

### Testes de Software e Usabilidade

Os testes de software demonstraram que o aplicativo Pet Life apresentou um desempenho positivo e consistente nas principais funcionalidades propostas. Durante os cenários avaliados, os usuários conseguiram realizar tarefas essenciais, como cadastrar pets, registrar medicamentos, acompanhar sintomas, acessar histórico clínico, controlar vacinas e utilizar o calendário. O resultado geral foi satisfatório, com alta taxa de conclusão das tarefas e destaque para os fluxos de medicamentos e sintomas, que atingiram 100% de sucesso. Isso confirma que as funções centrais do aplicativo estão operando corretamente e atendem às necessidades dos tutores e veterinários. Além disso, os testes ajudaram a identificar melhorias pontuais, reforçando que a solução é funcional, estável e preparada para evoluir. 

Durante os testes de usabilidade, o aplicativo Pet Life apresentou um resultado positivo, com 90% de conclusão geral das tarefas. Os fluxos de medicamentos e registro de sintomas e histórico clínico se destacaram, atingindo 100% de sucesso, o que confirma que as funcionalidades centrais do sistema estão claras e funcionais. Também identificamos alguns pontos de melhoria, principalmente nos fluxos de compartilhamento de acesso, cadastro e calendário, onde usuários com menor familiaridade tecnológica tiveram mais dificuldade. Com isso, os testes validaram a proposta do aplicativo e também indicaram melhorias importantes, como botões mais visíveis, uso de QR Code e uma navegação mais acessível. 

### Vídeo de apresentação

https://github.com/user-attachments/assets/ba980c9f-77f9-4050-b4d9-10c6cdc61517

