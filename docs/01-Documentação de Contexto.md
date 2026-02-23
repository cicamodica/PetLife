# Introdução

O cuidado com a saúde de animais de estimação tornou-se uma prioridade para muitas famílias, exigindo um acompanhamento tão rigoroso quanto o de seres humanos. No entanto, o contexto atual do cuidado animal é marcado pela fragmentação de informações veterinárias e pela falta de governança sobre quem manipula esses dados médicos. O problema central reside na desorganização e perda de dados críticos, além do risco inerente de tutores gerenciarem posologias e prescrições sem o rigor necessário, o que gera consequências diretas na saúde do animal. Este projeto tem como objetivo geral desenvolver o "Prontuário Pet Inteligente", um ecossistema digital colaborativo que centraliza toda a saúde do animal, com permissões de acesso estritas que separam a observação cotidiana da prescrição médica. A justificativa para este desenvolvimento apoia-se na necessidade de eliminar as falhas na imunização, evitar erros de tratamento e fornecer dados precisos para diagnósticos. O público-alvo engloba tutores modernos com diferentes necessidades e médicos veterinários que necessitam de informações consolidadas e controle sobre a conduta clínica para salvar vidas.

## Problema
No cenário atual da rotina de cuidados animais, a gestão da saúde do pet sofre com a falta de continuidade da informação e ausência de centralização. O tutor frequentemente perde ou não encontra informações essenciais, como carteiras de vacinação, registros de alergias ou resultados de exames passados em momentos críticos, o que compromete e atrasa os atendimentos de urgência. 

Olhando de ponta a ponta, essa desorganização não é apenas um problema de papelada, mas um grave gerador de risco clínico. Sem uma gestão delimitada, ocorrem falhas na imunização por esquecimento, necessidade de repetir exames invasivos desnecessariamente (redundância financeira e física) e, principalmente, uma alta probabilidade de erros de tratamento, onde o tutor pode errar doses ou horários de medicamentos prescritos. 

Além disso, no contexto diário da casa do tutor, ocorre o problema da "invisibilidade dos padrões". O dono do animal vivencia eventos isolados (uma alteração alimentar, um vômito horas depois), mas não consegue estruturar essas observações. Consequentemente, o tutor toma decisões "no escuro" e o veterinário não recebe os dados necessários para transformar esses gatilhos em uma medicina preventiva e em diagnósticos precisos. 

## Objetivos

Objetivo Geral: Desenvolver um software em formato de aplicativo que atue como o dossiê de saúde definitivo do animal, solucionando o problema da fragmentação de registros através da centralização de dados dispersos em informação acionável e acessível em segundos. 

Objetivos Específicos: 

Garantir a segurança em tratamentos e imunizações através de governança de dados: Desenvolver módulos de "Vacinas" e "Medicamentos" onde a criação e edição das prescrições (posologia exata, frequência, cálculo de próxima dose) sejam de acesso exclusivo do perfil Veterinário, restabelecendo ao Tutor apenas a função de visualização e confirmação (check) da administração, mitigando os erros de tratamento. 

Implementar um diário de Rotina: Criar um "Diário do Pet" gerido integralmente pelo tutor para o registro de sintomas e rotina diária (vômitos, coceiras), permitindo que o sistema ilumine padrões de causa e efeito que serão visualizados de forma estruturada pelo médico veterinário em consultas. 

Estabelecer uma Memória Clínica interoperável: Construir um repositório digital de "Histórico Clínico e Exames" onde tanto tutores quanto veterinários possam adicionar documentos e eventos médicos colaborativamente, garantindo que o histórico acompanhe o animal de forma unificada e ágil.

## Justificativa

A motivação principal para o desenvolvimento desta aplicação é transcender a simples "organização" para entregar segurança real e eliminar a ansiedade da gestão de saúde animal. O desenvolvimento de um sistema com permissões baseadas em papéis, justifica-se pelo fato de que a ausência de gestão centralizada gera o risco real de erros de doses de medicamentos. Ao aprofundar a aplicação em restrições onde apenas o veterinário insere a dose exata e o tutor apenas consome o alerta ativo, o software elimina a dependência da memória do tutor, garantindo que o tratamento seja seguido à risca. 

Além disso, a escolha de focar em um histórico médico colaborativo justifica-se pela premissa de que o "histórico acompanha o animal, não a clínica". Isso assegura aos donos a certeza de que, em uma emergência ou viagem, um novo veterinário de referência receberá imediatamente o perfil compartilhado completo com exames e cirurgias, tendo tudo o que precisa para salvar o animal.

## Público-Alvo

O ecossistema do aplicativo foi desenhado para atender a dois perfis fundamentais que interagem de forma complementar na gestão da saúde animal: o tutor (que vive a rotina diária) e o médico veterinário (a autoridade clínica). A relação de cada um com a tecnologia varia de acordo com seu nível de responsabilidade sobre os dados. 

1.O Tutor (Guardião da Rotina e Proprietário dos Dados) É o usuário administrador do "Prontuário Vivo" e quem detém o controle de compartilhamento da ferramenta. Sua relação com a tecnologia baseia-se na necessidade de organização, praticidade e automação para o dia a dia.  

Dentro deste grupo, a aplicação atende a três perfis comportamentais distintos: 
 
• O Tutor de Cuidado Crônico: Lida com animais idosos ou com doenças preexistentes. Sua relação com o app é intensiva e rigorosa, pois precisa gerenciar múltiplas medicações diárias e manter um histórico complexo de cirurgias. Utilizará ativamente o "Diário do Pet" para registrar sintomas e fará o acompanhamento contínuo dos tratamentos. 

• O Tutor Multitarefa: Possui uma vida profissional e pessoal corrida. Sua principal dor é o esquecimento. Portanto, depende ativamente das automações e alertas do sistema para não perder prazos de vacinas e aplicações de antipulgas em meio à correria do dia a dia. 

• A Família Viajante: Tutores dinâmicos que se deslocam com frequência. O foco desse perfil é a mobilidade. Precisam da carteira de vacinação digital e dos documentos essenciais do pet sempre à mão no smartphone para apresentar rapidamente em transportes, aeroportos ou hospedagens. 
 

2. O Médico Veterinário (Autoridade Clínica) Atua como o profissional técnico e o consumidor dos dados consolidados, sendo descrito como o "veterinário exigente". Sua relação com a tecnologia exige precisão, segurança e rapidez. Neste sistema, ele possui uma posição hierárquica superior na manipulação de dados clínicos sensíveis: 

• Governança e Prescrição: Para garantir um controle rigoroso e mitigar erros de tratamento, o veterinário é o único perfil com permissão para criar e editar posologias de medicamentos (doses e frequências) e registrar aplicações no histórico de vacinas. 

• Uso Consultivo: O veterinário recebe o perfil compartilhado pelo tutor para ter acesso instantâneo à "Memória Clínica" (exames, cirurgias e receitas passadas). 

• Apoio a Diagnósticos e Emergências: O uso da plataforma por este profissional visa agilizar diagnósticos futuros e evitar que ele tome decisões "no escuro". A ferramenta garante ao médico a certeza de que, especialmente em uma emergência, ele terá tudo o que precisa acessível em segundos para salvar a vida do animal. 
