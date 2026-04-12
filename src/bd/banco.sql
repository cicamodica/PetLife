-- Criação do Banco de Dados
CREATE DATABASE IF NOT EXISTS prontuario_pet;

USE prontuario_pet;

-- 1. Tabela de Usuários (Tutor e Veterinário)
CREATE TABLE usuarios (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha TEXT NOT NULL,
    perfil ENUM('tutor', 'veterinario') NOT NULL,
    telefone VARCHAR(20),
    crmv VARCHAR(20),
    cpf VARCHAR(20),
    data_nascimento DATE,
    endereco VARCHAR(255),
    cnpj VARCHAR(20),
    endereco_trabalho VARCHAR(255),
    is_logged_in TINYINT(1) NOT NULL DEFAULT 0,
    criado_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE = InnoDB;

-- 2. Tabela de Pets (HU-02, HU-11)
CREATE TABLE pets (
    id INT NOT NULL AUTO_INCREMENT,
    tutor_id INT NOT NULL,
    nome VARCHAR(100) NOT NULL,
    foto_url TEXT,
    peso_kg DECIMAL(5, 2),
    microchip VARCHAR(50),
    data_nascimento DATE,
    especie VARCHAR(50) NOT NULL,
    raca VARCHAR(50),
    criado_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_pet_tutor FOREIGN KEY (tutor_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- 3. Compartilhamento de Perfil (HU-09, HU-18)
CREATE TABLE compartilhamentos (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    veterinario_id INT NOT NULL,
    data_compartilhamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_comp_pet_vet (pet_id, veterinario_id),
    CONSTRAINT fk_comp_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    CONSTRAINT fk_comp_vet FOREIGN KEY (veterinario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- 4. Vacinas (HU-03, HU-12)
CREATE TABLE vacinas (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    veterinario_id INT,
    tipo VARCHAR(100) NOT NULL,
    data_aplicacao DATE NOT NULL,
    data_proxima_dose DATE,
    comprovante_url TEXT,
    alerta_reforco TINYINT(1) DEFAULT 1,
    observacoes TEXT,
    PRIMARY KEY (id),
    CONSTRAINT fk_vacina_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    CONSTRAINT fk_vacina_vet FOREIGN KEY (veterinario_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE = InnoDB;

-- 5. Tratamentos e Prescrições (HU-13)
CREATE TABLE tratamentos (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    veterinario_id INT NOT NULL,
    medicamento VARCHAR(100) NOT NULL,
    dose VARCHAR(50) NOT NULL,
    frequencia_horas INT,
    data_inicio DATE NOT NULL,
    data_fim DATE,
    ativo TINYINT(1) DEFAULT 1,
    PRIMARY KEY (id),
    CONSTRAINT fk_trat_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    CONSTRAINT fk_trat_vet FOREIGN KEY (veterinario_id) REFERENCES usuarios(id)
) ENGINE = InnoDB;

-- Administração de Doses (HU-04)
CREATE TABLE doses_administradas (
    id INT NOT NULL AUTO_INCREMENT,
    tratamento_id INT NOT NULL,
    data_hora_confirmacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    observacao TEXT,
    PRIMARY KEY (id),
    CONSTRAINT fk_dose_trat FOREIGN KEY (tratamento_id) REFERENCES tratamentos(id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- 6. Documentos Clínicos (HU-05, HU-14)
CREATE TABLE documentos (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    usuario_id INT NOT NULL,
    titulo VARCHAR(150) NOT NULL,
    tipo_doc VARCHAR(50),
    arquivo_url TEXT NOT NULL,
    data_upload TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_doc_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    CONSTRAINT fk_doc_user FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
) ENGINE = InnoDB;

-- 7. Eventos Médicos (HU-06, HU-15)
CREATE TABLE eventos_medicos (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    veterinario_id INT,
    tipo ENUM('consulta', 'cirurgia', 'internacao', 'outro') NOT NULL,
    descricao TEXT,
    data_evento DATETIME NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_evento_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    CONSTRAINT fk_evento_vet FOREIGN KEY (veterinario_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE = InnoDB;

-- 8. Registro Diário (HU-07, HU-16)
CREATE TABLE diario_pet (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    Registro TEXT,
    data_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_diario_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- 9. Eventos de Rotina (HU-08, HU-17)
CREATE TABLE eventos_rotina (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    servico VARCHAR(100) NOT NULL,
    data_hora DATETIME NOT NULL,
    recorrente TINYINT(1) DEFAULT 0,
    intervalo_dias INT,
    PRIMARY KEY (id),
    CONSTRAINT fk_rotina_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- 10. Contatos de Referência (HU-09)
CREATE TABLE contatos_referencia (
    id INT NOT NULL AUTO_INCREMENT,
    tutor_id INT NOT NULL,
    nome_contato VARCHAR(150) NOT NULL,
    telefone VARCHAR(20),
    clinica_vinculada VARCHAR(150),
    PRIMARY KEY (id),
    CONSTRAINT fk_contato_tutor FOREIGN KEY (tutor_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- =============================================================================
-- Dados espelhados do JSON Server (src/server/db.json)
-- Pets json-server com id string (QFjGV06TX9o, HOkJx4f2bNc) → ids inteiros 3 e 4.
-- =============================================================================

INSERT INTO usuarios (
    id, nome, email, senha, perfil, telefone, crmv,
    cpf, data_nascimento, endereco, cnpj, endereco_trabalho, is_logged_in, criado_at
) VALUES
(
    1,
    'Erison Guimarães',
    'erisonn.santos@gmail.com',
    '123456',
    'tutor',
    '(31) 99999-1111',
    NULL,
    '123.456.789-00',
    '1992-03-22',
    'Rua dos Jacarandás, 450 — Belo Horizonte/MG',
    NULL,
    NULL,
    1,
    '2026-01-10 10:00:00'
),
(
    2,
    'Cecilia Modica',
    'ceciliacmodica@gmail.com',
    '123456',
    'veterinario',
    '(31) 98888-2222',
    'MG-12345',
    NULL,
    '2000-07-12',
    NULL,
    '12.345.678/0001-99',
    'Av. Afonso Pena, 3000 — Belo Horizonte/MG',
    1,
    '2026-01-08 14:30:00'
);

INSERT INTO pets (
    id, tutor_id, nome, foto_url, peso_kg, microchip, data_nascimento, especie, raca, criado_at
) VALUES
(1, 1, 'Luna', NULL, 28.00, '982000123456789', '2023-02-15', 'Cão', 'Golden Retriever', '2026-01-12 09:00:00'),
(2, 1, 'Mingau', NULL, 4.50, '982000987654321', '2024-03-01', 'Gato', 'Persa', '2026-01-12 09:05:00'),
(3, 1, 'Luninha', NULL, 10.00, NULL, '2018-04-12', 'Cão', 'SRD', '2026-04-12 13:21:05'),
(4, 1, 'Reis', NULL, 5.00, NULL, '2011-04-12', 'Cão', 'SRD', '2026-04-12 13:23:20');

ALTER TABLE pets AUTO_INCREMENT = 5;

INSERT INTO compartilhamentos (id, pet_id, veterinario_id, data_compartilhamento) VALUES
(1, 1, 2, '2026-01-15 11:00:00'),
(2, 2, 2, '2026-01-15 11:05:00');

ALTER TABLE compartilhamentos AUTO_INCREMENT = 3;

INSERT INTO vacinas (
    id, pet_id, veterinario_id, tipo, data_aplicacao, data_proxima_dose, comprovante_url, alerta_reforco, observacoes
) VALUES
(1, 1, 2, 'V10 (múltipla canina)', '2025-06-10', '2026-01-15', NULL, 1, 'Pet em boas condições após aplicação.'),
(2, 1, 2, 'Antirrábica', '2025-06-10', '2026-06-10', NULL, 1, NULL),
(3, 2, 2, 'V4 (panleucopenia + respiratórias)', '2025-09-20', '2026-03-01', NULL, 1, 'Reforço anual sugerido.');

ALTER TABLE vacinas AUTO_INCREMENT = 4;

INSERT INTO tratamentos (
    id, pet_id, veterinario_id, medicamento, dose, frequencia_horas, data_inicio, data_fim, ativo
) VALUES
(1, 1, 2, 'Amoxicilina', '250 mg', 12, '2026-02-01', '2026-02-10', 0),
(2, 1, 2, 'Omeprazol', '10 mg', 24, '2026-03-01', NULL, 1);

ALTER TABLE tratamentos AUTO_INCREMENT = 3;

INSERT INTO doses_administradas (id, tratamento_id, data_hora_confirmacao, observacao) VALUES
(1, 1, '2026-02-01 08:00:00', 'Primeira dose com alimento.'),
(2, 1, '2026-02-01 20:00:00', NULL),
(3, 2, '2026-03-01 07:30:00', NULL);

ALTER TABLE doses_administradas AUTO_INCREMENT = 4;

INSERT INTO documentos (id, pet_id, usuario_id, titulo, tipo_doc, arquivo_url, data_upload) VALUES
(1, 1, 1, 'Exame de sangue — check-up', 'laboratorial', 'https://example.com/docs/luna-hemograma.pdf', '2026-01-20 16:00:00'),
(2, 2, 2, 'Laudo radiográfico', 'imagem', 'https://example.com/docs/mingau-rx.pdf', '2026-02-05 10:15:00');

ALTER TABLE documentos AUTO_INCREMENT = 3;

INSERT INTO eventos_medicos (id, pet_id, veterinario_id, tipo, descricao, data_evento) VALUES
(1, 1, 2, 'consulta', 'Consulta de rotina; peso estável. Orientações sobre dieta.', '2026-01-18 14:00:00'),
(2, 2, 2, 'consulta', 'Avaliação dental; agendar profilaxia na próxima visita.', '2026-02-02 09:30:00'),
(3, 1, NULL, 'outro', 'Registro enviado pelo tutor: pet mais ativo pela manhã.', '2026-03-10 07:00:00');

ALTER TABLE eventos_medicos AUTO_INCREMENT = 4;

INSERT INTO diario_pet (id, pet_id, `Registro`, data_registro) VALUES
(1, 1, 'Passeio de 30 minutos; apetite normal.', '2026-04-01 07:30:00'),
(2, 1, 'Refeições às 8h e 19h conforme orientação.', '2026-04-02 20:00:00'),
(3, 2, 'Brincadeira leve à tarde; uso do arranhador.', '2026-04-03 18:00:00');

ALTER TABLE diario_pet AUTO_INCREMENT = 4;

INSERT INTO eventos_rotina (id, pet_id, servico, data_hora, recorrente, intervalo_dias) VALUES
(1, 1, 'Banho e tosa', '2026-04-15 10:00:00', 1, 30),
(2, 2, 'Consulta vacinação (reforço)', '2026-03-01 09:00:00', 0, NULL);

ALTER TABLE eventos_rotina AUTO_INCREMENT = 3;

INSERT INTO contatos_referencia (id, tutor_id, nome_contato, telefone, clinica_vinculada) VALUES
(1, 1, 'Dr. Carlos Mendes', '(31) 97777-3333', 'Clínica Veterinária Centro'),
(2, 1, 'Dra. Maria Silva', '(31) 96666-4444', 'Pet Care Sul');

ALTER TABLE contatos_referencia AUTO_INCREMENT = 3;

ALTER TABLE usuarios AUTO_INCREMENT = 3;
