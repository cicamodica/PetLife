
# Projeto de Interface

No projeto de interface do sistema, estamos dando prioridade a aspectos como velocidade, facilidade de acesso e facilidade de uso, portanto o projeto apresenta uma aparência visual consistente em todas as telas.

## Diagrama de Fluxo

O diagrama apresenta o estudo do fluxo de interação do usuário com o sistema.

![docs\img\Diagrama em branco - Página 2 (2).png](<img/Diagrama em branco - Página 2 (2).png>)
Figura 01 - Diagrama de fluxo

## Wireframes

Conforme o diagrama de fluxo do projeto, apresentado no item anterior, as telas do aplicativo são apresentadas em detalhes nos itens que se seguem.

### Tela Inicial

Tela inicial para o usuário iniciar sua experiência no aplicativo

![docs/img/Página inicial.png](<img/Página inicial.png>)

Figura 02 - Tela inicial

### Tela de Login

Tela onde o usuário poderá realizar seu login no aplicativo caso já possua um cadastro

Requisitos associados: RF-07: O sistema deve autenticar os usuários (login/cadastro) e permitir que o Tutor conceda ou revogue o acesso do prontuário para Veterinários específicos.

![alt text](<img/Página de login.png>)

Figura 03 - Tela do Login

### Tela de Cadastro 

Tela onde o usuário poderá realizar seu cadastro. O fluxo completo do cadastro conta com uma tela para preenchimento de dados básicos, uma tela onde é definido o perfil do usuário e uma tela onde o usuário deve completar os dados de seu cadastro de acordo com o perfil selecionado anteriormente.

Requisitos associados: RF-07: O sistema deve autenticar os usuários (login/cadastro) e permitir que o Tutor conceda ou revogue o acesso do prontuário para Veterinários específicos.

![alt text](<img/Telas de cadastro.jpeg>)
Figura 04 - Tela de cadastro

### Tela Cadastro de Pets

Tela onde o usuário tutor pode realizar os cadastros de todos os seus pets no aplicativo. O fluxo completo do cadastro do pet se inicia na tela inicial do tutor já logado, onde ele pode clicar em "Novo" para adicionar um pet, ao salvar o cadastro ele tem acesso á tela do perfil do pet, onde poderá editar ou excluir os detalhes.

Requisitos associados: RF-01: O sistema deve permitir ao Tutor cadastrar e editar os dados completos e fotos de múltiplos pets, liberando o acesso apenas para leitura ao Veterinário.

![alt text](<img/Cadastro de pets.jpeg>)
Figura 05 - Tela de cadastro de pets

### Tela de Compartilhamento de Prontuário

Tela onde o usuário tutor pode conceder ou revogar o acesso de veterinários á visualização e edição do prontuário do seu pet.

Requisitos associados: RF-07: O sistema deve autenticar os usuários (login/cadastro) e permitir que o Tutor conceda ou revogue o acesso do prontuário para Veterinários específicos.

![alt text](<img/Tela de compartilhamento de prontuário.jpeg>)
Figura 06 - Tela de compartilhamento de prontuário

### Tela de Cadastro de Vacinas 

Tela onde o usuário veterinário pode realizar o cadastro de vacinas para o paciente. O fluxo completo se inicia na página inicial do veterinário dentro do aplicativo, onde ele seleciona o paciente desejado, no perfil do paciente ele consegue acessar a tela para adicionar uma nova vacina para aquele paciente.

Requisitos associados: RF-02: O sistema deve permitir ao Veterinário registrar vacinas e comprovantes. O sistema calculará automaticamente as datas de reforço e enviará notificações ao Tutor.

![alt text](<img/Tela de cadastro de vacinas.jpeg>)
Figura 07 - Tela de cadastro de vacinas

### Tela de Cadastro de Medicamentos

Tela onde o usuário veterinário pode realizar o cadastro de medicamentos para o paciente. O fluxo completo se inicia na página inicial do veterinário dentro do aplicativo, onde ele seleciona o paciente desejado, no perfil do paciente ele consegue acessar a tela para adicionar novos medicamentos para aquele paciente.

Requisitos associados: RF-03: O sistema deve permitir ao Veterinário prescrever tratamentos (inalteráveis pelo Tutor) e permitir ao Tutor apenas marcar o "check" das doses, enviando notificações de lembrete. 

![alt text](<img/Cadastro de medicamentos vet.jpeg>)
Figura 08 - Tela de cadastro de medicamentos

### Tela de Acompanhamento de Posologia

Tela onde o usuário tutor pode acompanhar a prescrição de medicamentos receitados pelo veterinário. O fluxo completo se inicia na página inicial do tutor dentro do aplicativo, onde ele pode visualizar e acessar diretamente as notificações de ' Alertas e Lembretes' ou ele seleciona o pet desejado, no perfil do pet ele consegue acessar a tela para acompanhar a posologia dos medicamentos prescritos pelo veterinário.

Requisitos associados: RF-03: O sistema deve permitir ao Veterinário prescrever tratamentos (inalteráveis pelo Tutor) e permitir ao Tutor apenas marcar o "check" das doses, enviando notificações de lembrete. 

![alt text](<img/Acompanhamento posologia.jpeg>)
Figura 09 - Tela de acompanhamento de posologia

### Tela de Histórico Clínico Tutor

Tela onde o usuário tutor pode adicionar informações anteriores sobre o histórico clínico do pet. O fluxo completo se inicia na página inicial do tutor dentro do aplicativo, onde ele pode selecionar o pet desejado, no perfil do pet ele consegue acessar a tela "Histórico" para adicionar ou visualizar informações anteriores.

Requisitos associados: RF-04: O sistema deve gerar uma linha do tempo cronológica de eventos médicos e permitir a ambos (Tutor e Veterinário) o upload e a categorização de exames. 

![alt text](<img/Histórico clínico tutor-1.jpeg>)
Figura 10 - Tela histórico clínico tutor

### Tela de Histórico Clínico Veterinário 

Tela onde o usuário veterinário pode adicionar informações anteriores sobre o histórico clínico do pet. O fluxo completo se inicia na página inicial do tutor dentro do aplicativo, onde ele pode selecionar o pet desejado, no perfil do pet ele consegue acessar a tela "Histórico" para adicionar ou visualizar informações anteriores.

Requisitos associados: RF-04: O sistema deve gerar uma linha do tempo cronológica de eventos médicos e permitir a ambos (Tutor e Veterinário) o upload e a categorização de exames.

![alt text](<img/Histórico clínico vet.jpeg>)
Figura 11 - Tela histórico clínico veterinário

### Tela do Diário do Pet

Tela onde o usuário tutor pode adicionar informações diárias sobre o pet que ele julga importantes (exemplo: não quis comer de manhã, vomitou a tarde etc.). O fluxo completo se inicia na página inicial do tutor dentro do aplicativo, onde ele pode selecionar o pet desejado, no perfil do pet ele consegue acessar a tela "Diário" para adicionar ou visualizar informações anteriores. O veterinário em seu perfil pode apenas visualizar as informações adicionadas pelo tutor.

Requisitos associados: RF-05: O sistema deve permitir ao Tutor registrar sintomas e ocorrências diárias de saúde com data e hora, permitindo ao Veterinário apenas a leitura.

Visualização do usuário tutor:

![alt text](<img/Diário do pet tutor.jpeg>)
Figura 12 - Tela diário do pet visão tutor

Visualização do usuário veterinário: 

![alt text](<img/Diário do pet vet.jpeg>)
Figura 13 - Tela diário do pet visão veterinário