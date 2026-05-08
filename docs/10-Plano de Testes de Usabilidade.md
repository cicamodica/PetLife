# Plano de Testes de Usabilidade 

## Definição do(s) objetivo(s)

- Verificar se tutores e veterinários conseguem concluir tarefas essenciais de gestão de saúde animal  sem dificuldades.  
- Identificar barreiras na navegação e interação com os formulários de saúde (medicamentos, vacinas, histórico).  
- Validar a fluidez do processo de compartilhamento de perfis entre o tutor e o veterinário.
- Avaliar a eficiência e a satisfação de ambos os perfis de usuário ao utilizar a interface.

## Seleção dos participantes
Ana Clara Mendes (24 anos) | Perfil: Tutor | Familiaridade com Tecnologia: Alta |

Roberto de Souza Almeida (58 anos) | Perfil: Tutor | Familiaridade com Tecnologia: Baixa |

Camila Fernandes Costa (35 anos) | Perfil: Tutor | Familiaridade com Tecnologia: Média |

Sônia Maria Ribeiro (64 anos) | Perfil: Tutor | Familiaridade com Tecnologia: Baixa|

João Pedro Carvalho (19 anos) | Perfil: Tutor | Familiaridade com Tecnologia: Alta |

Diego Martins Silva (42 anos) | Perfil: Tutor | Familiaridade com Tecnologia: Média |

Beatriz Oliveira Santos (29 anos) | Perfil: Tutor | Familiaridade com Tecnologia: Alta |

Fernando Gomes Pereira (51 anos) | Perfil: Tutor | Familiaridade com Tecnologia: Baixa |

Dra. Júlia Teixeira Lima (27 anos) | Perfil: Veterinário | Familiaridade com Tecnologia: Alta |

Dr. Marcelo Rocha (46 anos) | Perfil: Veterinário | Familiaridade com Tecnologia: Média |

Dra. Helena Castro Nogueira (55 anos) | Perfil: Veterinário | Familiaridade com Tecnologia: Baixa |

Dr. Lucas Ferreira Alves (34 anos) | Perfil: Veterinário | Familiaridade com Tecnologia: Alta |


## Definição de cenários de teste

**Cenário 1**

**Objetivo:** Avaliar a facilidade e eficiência do usuário (Tutor) ao criar sua conta e realizar o gerenciamento do perfil do seu pet.

**Contexto:** O usuário tutor acabou de baixar o aplicativo Pet Life. Ele deseja criar uma conta e cadastrar seu cachorro na plataforma para começar a acompanhar sua saúde. Em seguida, ele percebe que preencheu uma informação errada e precisa ajustá-la.

**Tarefa(s):** 
- Acessar o aplicativo e realizar o cadastro como Tutor.
- Na tela inicial, acessar a seção "Meus pets" e clicar em "Novo".
- Preencher as informações do pet (nome, espécie, raça, idade) e salvar.
- Acessar o perfil do pet recém-criado, selecionar a opção de editar, alterar a idade e salvar.
- Cadastrar rapidamente um segundo pet e, em seguida, excluí-lo permanentemente do sistema.

**Critério(s) de Sucesso(s):**
- O usuário consegue criar a conta e o pet sem pedir ajuda.
- A edição e a exclusão são feitas corretamente, refletindo imediatamente na tela inicial.
- Todo o processo ocorre em menos de 5 minutos, sem erros críticos (ex: não encontrar o botão de salvar).


**Cenário 2**

**Objetivo:** Validar o fluxo de comunicação e permissão de acesso (compartilhamento) entre a interface do Tutor e a interface do Veterinário.

**Contexto:** O tutor está em uma consulta presencial. O veterinário pede acesso ao histórico clínico do paciente no aplicativo Pet Life. O tutor precisa liberar esse acesso, e o veterinário precisa recebê-lo em seu próprio celular.

**Tarefa(s):** 
- Acessar o perfil do pet, clicar em "Compartilhar perfil" e gerar o código de acesso (ou QR Code).
- Veterinário: Acessar o aplicativo com sua conta de veterinário, ir em "Adicionar paciente", selecionar "Validar código" (ou ler QR Code) e inserir o código gerado pelo tutor.
- Tutor: Após a consulta, acessar a lista de veterinários vinculados ao pet e revogar o acesso.

**Critério(s) de Sucesso(s):**
- O tutor encontra rapidamente o botão de compartilhar.
- O veterinário consegue ler/inserir o código e o pet aparece imediatamente em sua lista de pacientes.
- O tutor consegue revogar o acesso sem dúvidas sobre o impacto da ação.


**Cenário 3**

**Objetivo:** Avaliar a clareza da interface na criação, controle de doses e edição de um tratamento medicamentoso.

**Contexto:** Após a consulta, o animal precisa tomar um antibiótico. O usuário (pode ser o tutor ou o veterinário que está com acesso) precisa registrar esse medicamento no sistema e sinalizar que a primeira dose já foi administrada.

**Tarefa(s):** 
- Acessar o módulo de "Medicamentos" no perfil do pet.
- Adicionar um novo registro preenchendo: Nome (ex: Antibiótico), Dosagem (ex: 500mg), Frequência (12h), Duração (7 dias) e Início para hoje. Salvar.
- Clicar sobre o card do medicamento recém-criado para abrir o histórico de doses.
- Na "Dose 1", definir o horário para a hora atual e confirmar (marcando como tomada).
- Voltar à tela principal, editar o medicamento alterando a dosagem para "250mg" e salvar.

**Critério(s) de Sucesso(s):**
- O usuário entende como preencher os campos de frequência e duração sem confusão.
- Ao marcar a primeira dose, o sistema projeta corretamente a segunda dose (+12h).
- A edição da dosagem é feita e atualizada na listagem sem quebrar o fluxo.

**Cenário 4**

**Objetivo:** Verificar se o Tutor consegue diferenciar, registrar e excluir eventos de saúde pontuais (sintomas) e eventos consolidados (histórico clínico).

**Contexto:** O pet apresentou vômito pela manhã. O tutor quer anotar esse sintoma diário e, logo depois, registrar no histórico que realizou uma consulta de emergência.

**Tarefa(s):** 
- Acessar o aplicativo e adicionar um "Sintoma diário" (Vômito) com a data de hoje.
- Acessar a Quick Action "Histórico Clínico" e adicionar um novo evento preenchendo os dados da consulta de emergência.
- Editar o texto do Histórico Clínico recém-criado.
- Voltar à tela de sintomas, selecionar o sintoma "Vômito" e deletá-lo.

**Critério(s) de Sucesso(s):**
- O usuário não confunde a área de "Sintomas Diários" com o "Histórico Clínico" geral.
- Consegue criar, editar o evento clínico e deletar o sintoma sem travamentos.
- As telas atualizam corretamente após a remoção do sintoma.
  

**Cenário 5**

**Objetivo:** Testar a usabilidade do calendário e o controle de vacinas, garantindo a organização da rotina.

**Contexto:** O tutor quer organizar os próximos compromissos do pet: registrar uma vacina que foi dada hoje e agendar um banho no calendário para o próximo final de semana.

**Tarefa(s):** 
- Acessar o módulo de "Vacinas", registrar uma nova vacina aplicada hoje e configurar a data da próxima dose. Salvar.
- Navegar até a aba "Calendário".
- Criar um novo evento do tipo "Banho e Tosa" para o próximo sábado às 10h.
- Clicar no evento de banho recém-criado e editá-horário para as 14h.
- Excluir o evento de banho do calendário.

**Critério(s) de Sucesso(s):**
- A vacina aplicada hoje reflete corretamente no histórico e a próxima dose vai para a aba de "agendadas".
- O usuário interage com os seletores de data/hora do calendário sem dificuldades.
- A edição e a exclusão do compromisso no calendário são intuitivas e a visualização é atualizada.
  
## Métodos de coleta de dados

Métricas quantitativas: Tempo gasto para concluir cada cenário, quantidade de cliques/toques na tela até a resolução, número de erros cometidos (caminhos errados selecionados) e taxa de sucesso (quantos conseguiram terminar a tarefa sem desistir).

Métricas qualitativas: Observação de expressões de frustração ou dúvida, técnica de Think-Aloud (pedir para o usuário pensar em voz alta enquanto navega) e comentários espontâneos sobre a interface.

Questionários pós-teste: Aplicação do formulário SUS (System Usability Scale) para medir matematicamente a usabilidade, seguido de perguntas curtas: A interface foi fácil de entender? Você encontrou dificuldades em alguma etapa? O que poderia ser melhorado?

