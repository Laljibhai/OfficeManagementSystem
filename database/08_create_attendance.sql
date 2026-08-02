DROP TABLE IF EXISTS attendance CASCADE;

CREATE TABLE attendance (
    attendance_id SERIAL PRIMARY KEY,

    worker_id INT NOT NULL,

    attendance_date DATE NOT NULL,

    check_in TIME,
    check_out TIME,

    status VARCHAR(20) NOT NULL DEFAULT 'Present',

    remarks TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_attendance_worker
        FOREIGN KEY (worker_id)
        REFERENCES workers(worker_id)
);