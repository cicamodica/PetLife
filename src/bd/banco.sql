-- Criação do Banco de Dados
CREATE DATABASE IF NOT EXISTS prontuario_pet;

USE prontuario_pet;

-- 1. Tabela de Usuários (Tutor e Veterinário)
CREATE TABLE usuarios (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha_hash TEXT NOT NULL,
    perfil ENUM('tutor', 'veterinario') NOT NULL,
    telefone VARCHAR(20),
    crmv VARCHAR(20),
    -- RF-07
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
    UNIQUE KEY (pet_id, veterinario_id),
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
    CONSTRAINT fk_vacina_vet FOREIGN KEY (veterinario_id) REFERENCES usuarios(id) ON DELETE
    SET
        NULL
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
    CONSTRAINT fk_evento_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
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