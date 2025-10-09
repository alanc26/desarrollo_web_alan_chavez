-- Active: 1757609747369@@127.0.0.1@3306@tarea2
-- Crear usuario

CREATE USER 'cc5002'@'localhost' IDENTIFIED BY 'programacionweb';
GRANT ALL PRIVILEGES ON tarea2.* TO 'cc5002'@'localhost';
