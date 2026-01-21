-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Servidor: db
-- Tiempo de generación: 02-12-2025 a las 18:23:33
-- Versión del servidor: 8.0.43
-- Versión de PHP: 8.3.26

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `sagas_peliculas`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `peliculas`
--

CREATE TABLE `peliculas` (
  `id` int NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `descripcion` text,
  `saga_id` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `peliculas`
--

INSERT INTO `peliculas` (`id`, `nombre`, `descripcion`, `saga_id`) VALUES
(1, 'La Comunidad del Anillo', 'Primera película de la saga El Señor de los Anillos', 1),
(2, 'Las Dos Torres', 'Segunda película de la saga El Señor de los Anillos.', 1),
(3, 'El Retorno del Rey', 'Tercera película de la saga El Señor de los Anillos.', 1),
(4, 'Star Wars: Episodio IV - Una Nueva Esperanza', 'Primera película estrenada de Star Wars.', 2),
(5, 'Star Wars: Episodio V - El Imperio Contraataca', 'Segunda película de Star Wars.', 2),
(6, 'Star Wars: Episodio VI - El Retorno del Jedi', 'Tercera película de Star Wars.', 2),
(7, 'Harry Potter y la Piedra Filosofal', 'Primera película de Harry Potter.', 3),
(8, 'Harry Potter y la Cámara Secreta', 'Segunda película de Harry Potter.', 3),
(9, 'Harry Potter y el Prisionero de Azkaban', 'Tercera película de Harry Potter.', 3);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `sagas`
--

CREATE TABLE `sagas` (
  `id` int NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `genero` varchar(50) NOT NULL,
  `descripcion` text
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `sagas`
--

INSERT INTO `sagas` (`id`, `nombre`, `genero`, `descripcion`) VALUES
(1, 'El Señor de los Anillos', 'Fantasía', 'Saga épica de fantasía basada en los libros de Tolkien.'),
(2, 'Star Wars', 'Ciencia ficción', 'Saga de ciencia ficción que narra la lucha entre el bien y el mal en una galaxia muy lejana.'),
(3, 'Harry Potter', 'Fantasía', 'Saga que sigue las aventuras de un joven mago en Hogwarts.'),
(58, 'a', 'aaaa', 'aaaaaaaa');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `peliculas`
--
ALTER TABLE `peliculas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`),
  ADD KEY `saga_id` (`saga_id`);

--
-- Indices de la tabla `sagas`
--
ALTER TABLE `sagas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `peliculas`
--
ALTER TABLE `peliculas`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT de la tabla `sagas`
--
ALTER TABLE `sagas`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=59;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `peliculas`
--
ALTER TABLE `peliculas`
  ADD CONSTRAINT `peliculas_ibfk_1` FOREIGN KEY (`saga_id`) REFERENCES `sagas` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
