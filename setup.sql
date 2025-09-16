CREATE DATABASE api_jwt_demo;

USE api_jwt_demo;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,    -- ID único del usuario
    usuario VARCHAR(50) NOT NULL UNIQUE,  -- Nombre de usuario
    password CHAR(32) NOT NULL            -- Contraseña en formato MD5
);

-- Insertar usuarios de prueba
INSERT INTO usuarios (usuario, password) VALUES ('carlos', MD5('1234'));
INSERT INTO usuarios (usuario, password) VALUES ('maria', MD5('abcd'));
