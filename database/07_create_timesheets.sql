DROP TABLE IF EXISTS timesheets CASCADE;

CREATE TABLE timesheets (
    timesheet_id SERIAL PRIMARY KEY,

    worker_id INT NOT NULL,
    project_id INT NOT NULL,
    task_id INT,

    work_date DATE NOT NULL,

    start_time TIME,
    end_time TIME,

    total_hours DECIMAL(5,2),

    remarks TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_timesheet_worker
        FOREIGN KEY (worker_id)
        REFERENCES workers(worker_id),

    CONSTRAINT fk_timesheet_project
        FOREIGN KEY (project_id)
        REFERENCES projects(project_id),

    CONSTRAINT fk_timesheet_task
        FOREIGN KEY (task_id)
        REFERENCES tasks(task_id)
);