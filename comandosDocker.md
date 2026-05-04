# comandos necesarios para la actividad: 
1. crear la red me mysql: docker network create red_mysql
2. crear el contendor en docker y ejecutarlo: docker run -d --name practicaDespliegue --network red_mysql -e MYSQL_ROOT_PASSWORD=Admin1234 -e MYSQL_ROOT_HOST=% mysql:latest
3. intalar y ejecutar phpMyAdmin para entrar desde el navegador:
docker run -d --name phpmyadmin --network red_mysql -e PMA_HOST=practicaDespliegue -e PMA_PORT=3306 -p 8080:80 phpmyadmin/phpmyadmin

## DDL de base de datos 
CREATE DATABASE pruebaDespegueBD
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_general_ci;

USE pruebaDespegueBD;

CREATE TABLE personas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL
);
