# Plano de Testes de Software

Os testes funcionais a serem realizados na aplicação são descritos a seguir:
 
| **Caso de Teste**  | **CT01 –** Gerencimento de pet |
|:---:	|:---:	|
|	Requisito Associado 	| RF-01 - O sistema deve permitir que os tutores cadastrem, edite e delete seus pets, incluindo informações como nome, espécie, raça, idade e histórico médico simplificado.  |
| Objetivo do Teste  | - Validar o funcionamento do gerenciamento de Pet no app |
| Passos  | - Acessar o aplicativo <br> - Realizar login ou cadastro <br> - A partir da tela inicial do aplicativo, na seção Meus pets clicar no botão de novo <br> - Cadastrar informações do pet e clicar em adicionar <br> - Para deletar ou editar o usuário deve entrar no perfil do pet na home page <br>
|Critério de Êxito | - O usuário consegue criar, deletar e editar um pet.|
|   |   |
| **Caso de Teste** 	| **CT02 –**	|
|Requisito Associado | RF-02	- O sistema deve permitir o registro, edição e exclusão de vacinas aplicadas e agendadas, incluindo informações como tipo de vacina, data de aplicação e próximas doses. Deve também possibilitar o acompanhamento do histórico vacinal e o controle de vacinas futuras. |
| Objetivo do Teste 	| - Validar o ciclo completo de controle de vacinas, garantindo que o usuário consiga registrar novas aplicações ou agendamentos, visualizar o histórico de forma clara (diferenciando vacinas aplicadas de futuras), editar dados de registros existentes e excluir vacinas quando necessário. |
| Passos 	| -1. Acessar o módulo de Vacinas/Histórico Vacinal.2. (Registro) Adicionar uma nova vacina preenchendo tipo, data, status (aplicada/agendada) e próxima dose, e salvar.3. (Visualização) Verificar se a vacina aparece corretamente na listagem do histórico e de doses futuras.4. (Edição) Selecionar a vacina recém-criada, editar uma informação (ex: alterar de agendada para aplicada) e salvar.5. (Exclusão) Clicar para excluir a vacina e confirmar a exclusão no sistema. |
|Critério de Êxito | - O sistema executa todas as ações sem erros, exibindo mensagens de confirmação em cada etapa (criação, edição e exclusão). As informações salvas ou alteradas refletem imediatamente na listagem, e, após a exclusão, o registro desaparece permanentemente do histórico do paciente.|
|   |   |
| **Caso de Teste** 	| **CT03 –**  Gestão de Medicamentos	|
|Requisito Associado | RF-03	- O sistema deve permitir o registro, edição e exclusão de prescrições de tratamentos contínuos, incluindo informações como medicamento, dosagem e frequência. Além disso, o tutor deve poder registrar a administração de cada dose, possibilitando o acompanhamento do cumprimento do tratamento ao longo do tempo. |
| Objetivo do Teste 	| Validar se o sistema permite realizar o CRUD completo de um medicamento e calcular/registrar as doses corretamente em uma única jornada. |
| Passos 	| 1.Acesse a tela "Novo Medicamento". 2.Preencha os campos: Nome (ex: *Dipirona*), Dosagem (ex: *10 ml*), Frequência (ex: *12 horas*) e Duração (ex: *5 dias*).3.Defina a "Data de Início" para hoje. 3.Salve o registro. 4.Localize o card do medicamento recém-criado na listagem. 5.Clique no ícone de edição (lápis). 6.Altere o campo "Dosagem" para *15 ml* e salve. 7.Clique sobre o card na lista para abrir o modal de histórico de doses. 8. Na "Dose 1", clique no botão "Definir Primeiro Horário". 9. Selecione a hora atual no componente de relógio e confirme. 10.Feche o modal de doses. 11.Clique no ícone de lixeira do respectivo card e confirme a exclusão no modal de alerta. |
|Critério de Êxito |O medicamento é salvo no banco e listado na interface sem erros. -A interface atualiza e reflete a nova dosagem (`15 ml`) imediatamente após o salvamento. -Ao confirmar a Dose 1, a mesma recebe o status visual de concluída (*check*) e o sistema projeta os horários exatos das próximas doses automaticamente (somando o intervalo definido, ex: +12h).-O card é removido definitivamente da listagem após a confirmação do modal destrutivo. |
|  	|  	|
| **Caso de Teste** 	| **CT04 – Gerar Histórico Clínico**	|
|Requisito Associado | RF-04	- O sistema deve oferecer uma linha do tempo de saúde do pet, onde os tutores podem registrar e acompanhar eventos clínicos, incluindo upload de resultados de exames, imagens e laudos médicos. Cada registro poderá ser criado, visualizado, editado e excluído, permitindo ao tutor manter as informações sempre atualizadas e organizadas ao longo do tempo. |
| Objetivo do Teste 	| Verificar se o usuário consegue visualizar, adicionar, editar ou deletar um evento de histórico clínico. |
| Passos 	| - Acessar o aplicativo <br> - Realizar login ou cadastro <br> - A partir da tela inicial do aplicativo, acessar o perfil de determinado pet/paciente <br> - Acessar a Quick Action 'Histórico' <br> - Visualizar e acessar dados completos de Históricos adicionados anteriormente <br> - Clicar em 'Adicionar' <br> - Preencher dados solicitados e salvar <br> - Verificar se a página de Histórico Clínico foi atualizada com o novo evento adicionado <br> - Editar os eventos já existentes <br> - Verificar se as informações foram atualizadas <br> - Deletar um evento adicionado anteriormente <br> - Verificar a atualização da página sem o evento deletado. |
|Critério de Êxito | - O Histórico Clínico foi visualizado, adicionado, editado ou deletado com sucesso. |
|   |   |
| **Caso de Teste** 	| **CT05 –**	|
|Requisito Associado | RF-05	- O sistema deve permitir que os tutores registrem, editem e excluam sintomas diários ou ocorrências anormais do pet, possibilitando a criação de um diário de saúde organizado cronologicamente. |
| Objetivo do Teste 	| - |
| Passos 	| - |
|Critério de Êxito | - |
|   |   |
| **Caso de Teste** 	| **CT06 - Tela de compartilhamento**	|
|Requisito Associado | RF-06	- O sistema deve permitir que o tutor compartilhe o perfil do seu pet com um veterinário, concedendo acesso às informações clínicas (histórico, medicamentos e vacinas), com possibilidade de revogação do acesso a qualquer momento. |
| Objetivo do Teste 	|  Verificar se o usuário consegue compartilhar o perfil do pet com um veterinário (a partir de um código numérico, de um QR Code ou diretamente no card do veterinário) ou revogar o compartilhamento. |
| Passos 	| Tutor: <br> - Acessar o aplicativo <br> - Realizar login ou cadastro <br> - A partir da tela inicial de tutor, acessar o perfil de determinado pet <br> - Confirmar se o pet já não está vinculado a algum veterinário no campo 'veterinário responsável' <br> - Descer a tela e clicar no botão 'Compartilhar perfil' <br> - Na tela de compartilhamento clicar no botão 'gerar' para gerar os códigos de compartilhamento <br> - Encaminhar o código gerado para o veterinário ou permitir que ele leia o QR Code <br> - Verificar o vínculo automático ao ler o código no campo 'veterinário responsável' da página de perfil do pet ou na própria lista de veterinários que tem na página de compartilhamentos <br> - Para revogar o acesso do veterinário, na página de compartilhamento, vá ao card do veterinário vinculado ao pet, na lista de veterinários próximos e clique no botão 'revogar' <br> - Verifique se o vínculo foi automaticamente desfeito. <br> Veterinário: <br> - Acessar o aplicativo <br> - Realizar login ou cadastro <br> - A partir da tela inicial de veterinário, acessar a tab 'adicionar' <br> - Na página 'Adicionar paciente' clicar em 'validar código' para o código numérico ou 'Ler QR Code'  <br> - Verificar o vículo automatíco com o paciente. |
|Critério de Êxito | O tutor conseguiu compartilhar ou revogar o perfil do pet com o veterinário. Veterinário conseguiu ler os códigos e ter acesso ao perfil do paciente. |
|   |   |
| **Caso de Teste** 	| **CT07 - Gestão de usuários**	|
|Requisito Associado | RF-07	- O sistema deve gerenciar autenticação de usuários e permissões de acesso aos dados dos pets. |
| Objetivo do Teste 	| Verificar se o usuário consegue se cadastrar, logar, editar perfil, alterar senha e excluir a conta. |
| Passos 	| - Cadastrar uma conta <br> - Realizar login <br> - Escolher se a conta será de veterinário ou tutor <br> - Preencher perfil <br> - Editar perfil <br> - Alterar senha <br> - Excluir conta |
|Critério de Êxito | - Usuário consegue se cadastrar, realizar login, preencher e editar seu perfil, alterar senha e excluir a conta com sucesso. |
|   |   |
| **Caso de Teste** 	| **CT08 -**	|
|Requisito Associado | RF-08	-O sistema deve oferecer uma agenda em formato de calendário, permitindo que o tutor registre e organize os compromissos do pet, como vacinas, consultas, exames, banho e tosa (petshop), entre outros. A agenda deve permitir o gerenciamento completo dos compromissos, possibilitando criar, visualizar, editar e excluir eventos, garantindo organização e acompanhamento das rotinas do pet. |
| Objetivo do Teste 	| Verificar se o usuário consegue acessar o calendário, criar, visualizar, editar e excluir eventos de rotina do pet. |
| Passos 	| - Acessar o aplicativo e realizar o login ou cadastro <br> - Navegar até a aba 'Calendário' <br> - Clicar em 'Novo Evento', preencher os dados solicitados e salvar <br> - Verificar se o novo Evento foi adicionado e está visível na página de Calendário <br> - Selecionar um Evento existente e acionar a opção 'Editar' <br> - Alterar uma informação do Evento e confirmar o salvamento <br> - Selecionar um Evento e realizar a ação de 'Excluir' <br> - Validar se o Evento foi removido e se a página do Calendário foi atualizada sem o item excluído |
| Critério de Êxito | - O usuário deve conseguir acessar o calendário, criar eventos, visualizar, editar e excluir eventos corretamente, garantindo que o sistema atualize a lista sem inconsistências após cada operação.|
