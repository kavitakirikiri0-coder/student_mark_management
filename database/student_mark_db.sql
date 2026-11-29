CREATE DATABASE IF NOT EXISTS student_mark_db;
USE student_mark_db;

CREATE TABLE IF NOT EXISTS StudentMarks (
    StudentID INT PRIMARY KEY AUTO_INCREMENT,
    StudentName VARCHAR(100) NOT NULL,
    Subject VARCHAR(50) NOT NULL,
    Marks INT NOT NULL CHECK (Marks BETWEEN 0 AND 100),
    ExamDate DATE NOT NULL
);

-- Optional sample records for checking the UI
INSERT INTO StudentMarks (StudentName, Subject, Marks, ExamDate) VALUES
('Kavita Kirikiri', 'Java Programming', 90, '2026-11-20'),
('Arun Kumar', 'Database Management', 82, '2026-11-20'),
('Priya Sharma', 'Computer Networks', 76, '2026-11-21'),
('Rohan Das', 'Software Engineering', 64, '2026-11-21'),
('Sneha Hegde', 'Theory of Computation', 48, '2026-11-22');
