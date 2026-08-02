CREATE TABLE projects (
    project_id SERIAL PRIMARY KEY,

    client_id INT NOT NULL,

    project_code VARCHAR(30) UNIQUE,
    project_name VARCHAR(200) NOT NULL,
    project_type VARCHAR(50),

    site_address TEXT,

    start_date DATE,
    end_date DATE,

    budget DECIMAL(15,2),

    status VARCHAR(30) DEFAULT 'Planning',

    progress INT DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),

    description TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_project_client
        FOREIGN KEY (client_id)
        REFERENCES clients(client_id)
);