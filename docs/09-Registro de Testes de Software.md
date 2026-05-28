# Registro de Testes de Software

Para cada caso de teste definido no Plano de Testes de Software, realizamos o registro das evidências dos testes feitos na aplicação, que comprovam que o critério de êxito foi alcançado.
| **Caso de Teste** | **CT01 – Gerencimento de pet** |
|:---: |:---: |
| Requisito Associado | RF-01 - O sistema deve permitir que os tutores cadastrem, edite e delete seus pets, incluindo informações como nome, espécie, raça, idade e histórico médico simplificado. |
|Registro de evidência | - |
|Responsável pelo teste | - |

|   **Caso de Teste**    |                                                                                                                                  **CT02 - Gerenciamento de vacinas**                                                                                                                                   |
| :--------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|  Requisito Associado   | RF-02 - O sistema deve permitir o registro, edição e exclusão de vacinas aplicadas e agendadas, incluindo informações como tipo de vacina, data de aplicação e próximas doses. Deve também possibilitar o acompanhamento do histórico vacinal e o controle de vacinas futuras. |
| Registro de evidência  |                                                                                                                                       -                                                                                                                                        |
| Responsável pelo teste |                                                                                                                                       -                                                                                                                                        |

|   **Caso de Teste**    |                                                                                                                                                         **CT03 – Gerenciamento de medicamentos**                                                                                                                                                         |
| :--------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|  Requisito Associado   | RF-03 - O sistema deve permitir o registro, edição e exclusão de prescrições de tratamentos contínuos, incluindo informações como medicamento, dosagem e frequência. Além disso, o tutor deve poder registrar a administração de cada dose, possibilitando o acompanhamento do cumprimento do tratamento ao longo do tempo. |
| Registro de evidência  |                                                                                                                                                              -                                                                                                                                                              |
| Responsável pelo teste |                                                                                                                                                              -                                                                                                                                                              |

|  **Caso de Teste**  |                                **CT04 – Histórico Clínico**                                |
| :-----------------: | :----------------------------------------------------------------------------------------: |
| Requisito Associado | RF-04 - O sistema deve oferecer duas visões diferentes: uma do tutor e uma do veterinário. |

Na visão do tutor, deve aparecer uma linha do tempo com as informações de saúde do pet, no qual os tutores podem vincular um veterinário ao pet escolhido ou gerar um QRcode para o veterinário ter acesso ao histórico clínico compartilhado do pet. Além disso, pode adicionar, visualizar, editar e excluir os registros do histórico clínico, incluindo a possibilidade de realizar o upload de resultados de exames, imagens e laudos médicos.
Na visão do veterinário, deve aparecer uma linha do tempo com as informações de saúde dos pets que seus respectivos tutores forneceram acesso. Assim, nesses pets, poderá adicionar, visualizar, editar e excluir os registros do histórico clínico, incluindo a possibilidade de realizar o upload de resultados de exames, imagens e laudos médicos. |
|Registro de evidência | **Visão do Tutor** <br> <video src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t7-g1-petlife/raw/refs/heads/main/src/petlife/assets/video/historico-clinico-tutor-moldura.mp4" width="390" height="690" controls></video> <br><br> **Visão do Veterinário** <br> <video src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t7-g1-petlife/raw/refs/heads/main/src/petlife/assets/video/historico-clinico-veterinario-moldura.mp4" width="390" height="690" controls></video> |
|Responsável pelo teste | Márcia Maria dos Reis Marques |

|   **Caso de Teste**    |                                                                                        **CT05 – Diário do Pet**                                                                                         |
| :--------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|  Requisito Associado   | RF-05 - O sistema deve permitir que os tutores registrem, editem e excluam sintomas diários ou ocorrências anormais do pet, possibilitando a criação de um diário de saúde organizado cronologicamente. |
| Registro de evidência  |                    <img width="390" height="690" alt="Registro de treste Diário Pet final" src="https://github.com/user-attachments/assets/fe3841e8-27d6-4d8a-8ed2-9834d21cdb0b" />                     |
| Responsável pelo teste |                                                                                      Maria Cecilia Caruzzo Modica                                                                                       |

|   **Caso de Teste**    |                                                                                                     **CT06 – Tela de compartilhamento**                                                                                                     |
| :--------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|  Requisito Associado   | RF-06 - O sistema deve permitir que o tutor compartilhe o perfil do seu pet com um veterinário, concedendo acesso às informações clínicas (histórico, medicamentos e vacinas), com possibilidade de revogação do acesso a qualquer momento. |
| Registro de evidência  |                                                                                                                      -                                                                                                                      |
| Responsável pelo teste |                                                                                                                      -                                                                                                                      |

|   **Caso de Teste**    |                                             **CT07 – Página de Login e de Cadastro**                                              |
| :--------------------: | :--------------------------------------------------------------------------------------------------: |
|  Requisito Associado   | RF-07 - O sistema deve gerenciar autenticação de usuários e permissões de acesso aos dados dos pets. |
| Registro de evidência  |                                                  -                                                   |
| Responsável pelo teste |                                                  -                                                   |

|   **Caso de Teste**    |                                                                                                                                                                                               **CT08 – **                                                                                                                                                                                               |
| :--------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|  Requisito Associado   | RF-08 -O sistema deve oferecer uma agenda em formato de calendário, permitindo que o tutor registre e organize os compromissos do pet, como vacinas, consultas, exames, banho e tosa (petshop), entre outros. A agenda deve permitir o gerenciamento completo dos compromissos, possibilitando criar, visualizar, editar e excluir eventos, garantindo organização e acompanhamento das rotinas do pet. |
| Registro de evidência  |                                                                                                                                                                                                    -                                                                                                                                                                                                    |
| Responsável pelo teste |                                                                                                                                                                                                    -                                                                                                                                                                                                    |

## Relatório de testes de software

Apresente e discuta detalhadamente os resultados obtidos nos testes realizados, destacando tanto os pontos fortes quanto as fragilidades identificadas na solução. Explique como os aspectos positivos contribuem para o desempenho e a usabilidade do sistema, e como os pontos fracos impactam sua eficácia.

Descreva as principais falhas detectadas durante os testes, fornecendo exemplos concretos e evidências que sustentem essas observações. Explicite os impactos dessas falhas na experiência do usuário, na funcionalidade do sistema e nos objetivos do projeto.

Com base nessas análises, detalhe as estratégias que o grupo pretende adotar para corrigir as deficiências e aprimorar a solução nas próximas iterações. Inclua ações específicas, como ajustes no código, modificações na interface, otimizações de desempenho ou melhorias na acessibilidade e usabilidade.

Por fim, apresente e/ou proponha as melhorias a partir dos testes realizados, destacando os ganhos obtidos e como essas alterações contribuem para a evolução do projeto.
