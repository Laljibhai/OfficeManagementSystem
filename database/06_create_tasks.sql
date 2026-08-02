CREATE TABLE tasks (
    task_id SERIAL PRIMARY KEY,

    project_id INT NOT NULL,
    assigned_to INT NOT NULL,

    task_title VARCHAR(200) NOT NULL,
    task_description TEXT,

    priority VARCHAR(20) DEFAULT 'Medium',

    status VARCHAR(30) DEFAULT 'Pending',

    start_date DATE,
    due_date DATE,
    completed_date DATE,

    estimated_hours DECIMAL(5,2),
    actual_hours DECIMAL(5,2),

    progress INT DEFAULT 0
        CHECK (progress >= 0 AND progress <= 100),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_task_project
        FOREIGN KEY (project_id)
        REFERENCES projects(project_id),

    CONSTRAINT fk_task_worker
        FOREIGN KEY (assigned_to)
        REFERENCES workers(worker_id)
);