
CREATE DATABASE IF NOT EXISTS course_management_system;
USE course_management_system;

-- 1. Users table
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    designation VARCHAR(100),
    role ENUM('admin', 'coordinator', 'staff') DEFAULT 'staff',
    status ENUM('active', 'inactive') DEFAULT 'active'
);

-- 2. Courses table
CREATE TABLE IF NOT EXISTS courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_planned_hours DECIMAL(8,2) NOT NULL,
    status ENUM('planned', 'ongoing', 'completed', 'cancelled') DEFAULT 'planned'
);

-- 3. Modules table
CREATE TABLE IF NOT EXISTS modules (
    module_id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours DECIMAL(8,2) NOT NULL,
    status ENUM('pending', 'in_progress', 'completed') DEFAULT 'pending',
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);

-- 4. Schedules table
CREATE TABLE IF NOT EXISTS schedules (
    schedule_id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_id INT NOT NULL,
    staff_id INT NOT NULL,
    schedule_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    session_type ENUM('theory', 'practical', 'lab', 'workshop') NOT NULL DEFAULT 'theory',
    topic VARCHAR(255),
    status ENUM('scheduled', 'completed', 'cancelled') DEFAULT 'scheduled',
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(course_id),
    FOREIGN KEY (module_id) REFERENCES modules(module_id),
    FOREIGN KEY (staff_id) REFERENCES users(user_id),
    FOREIGN KEY (created_by) REFERENCES users(user_id)
);

-- 5. Teaching logs table
-- schedule_id is UNIQUE: one schedule has at most one teaching log (one-to-one)
CREATE TABLE IF NOT EXISTS teaching_logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    schedule_id INT NOT NULL UNIQUE,
    staff_id INT NOT NULL,
    topics_covered TEXT NOT NULL,
    actual_start_time TIME NOT NULL,
    actual_end_time TIME NOT NULL,
    hours_completed DECIMAL(5,2) NOT NULL,
    remarks TEXT,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    reviewed_by INT,
    rejection_reason TEXT,
    reviewed_at TIMESTAMP NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (schedule_id) REFERENCES schedules(schedule_id),
    FOREIGN KEY (staff_id) REFERENCES users(user_id),
    FOREIGN KEY (reviewed_by) REFERENCES users(user_id)
);



INSERT INTO courses
(course_name, description, start_date, end_date, total_planned_hours, status)
VALUES
('Java Full Stack', 'Complete Java Full Stack Development', '2026-01-01', '2026-03-31', 180.00, 'ongoing'),

('Python Programming', 'Python Programming and Development', '2026-01-05', '2026-03-15', 120.00, 'ongoing'),

('MERN Stack', 'MongoDB, Express, React and Node.js', '2026-02-01', '2026-05-31', 200.00, 'planned'),

('Data Science', 'Data Analysis and Machine Learning', '2026-01-10', '2026-04-30', 160.00, 'ongoing'),

('Web Development', 'HTML, CSS, JavaScript and Bootstrap', '2025-10-01', '2025-12-15', 100.00, 'completed');

INSERT INTO users (name, email, password, phone, designation, role, status)
VALUES
('Tanishka Patil', 'tanishka@gmail.com', '123456', '9876543210', 'Admin', 'admin', 'active'),
('Rahul Patil', 'rahul@gmail.com', 'rahul123', '9876543211', 'Course Coordinator', 'coordinator', 'active'),
('Priya Sharma', 'priya@gmail.com', 'priya123', '9876543212', 'Teaching Staff', 'staff', 'active'),
('Amit Shah', 'amit@gmail.com', 'amit123', '9876543213', 'Lab Assistant', 'staff', 'active'),
('Sneha More', 'sneha@gmail.com', 'sneha123', '9876543214', 'Coordinator', 'coordinator', 'inactive');


