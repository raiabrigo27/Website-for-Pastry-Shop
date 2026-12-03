-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 07, 2024 at 02:27 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `health_database`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin`
--

CREATE TABLE `admin` (
  `id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admin`
--

INSERT INTO `admin` (`id`, `username`, `password`) VALUES
(60001, 'admin', '$2y$10$YzcF3Dp.BedIYpHWyVWeKOFIR1Nl.WeKqmYPDgoqcHyDahlKnLeKG');

-- --------------------------------------------------------

--
-- Table structure for table `daily_sales`
--

CREATE TABLE `daily_sales` (
  `id` int(11) NOT NULL,
  `date` date NOT NULL,
  `number_of_orders` int(11) NOT NULL,
  `total_accounts` int(11) NOT NULL,
  `profit` decimal(10,2) NOT NULL,
  `profit_growth` decimal(5,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `daily_sales`
--

INSERT INTO `daily_sales` (`id`, `date`, `number_of_orders`, `total_accounts`, `profit`, `profit_growth`) VALUES
(50001, '2024-11-06', 180, 450, 7800.00, 8.50),
(50002, '2024-11-07', 200, 452, 8000.00, 2.56),
(50003, '2024-11-08', 190, 454, 7600.00, -5.00),
(50004, '2024-11-09', 210, 456, 7900.00, 3.95),
(50005, '2024-11-10', 220, 458, 8000.00, 1.27),
(50006, '2024-11-11', 200, 460, 7500.00, -6.25),
(50007, '2024-11-12', 230, 463, 7700.00, 2.67),
(50008, '2024-11-13', 240, 465, 7800.00, 1.30),
(50009, '2024-11-14', 250, 467, 8000.00, 2.56),
(50010, '2024-11-15', 260, 470, 7900.00, -1.25),
(50011, '2024-11-16', 240, 472, 7600.00, -3.80),
(50012, '2024-11-17', 230, 474, 7400.00, -2.63),
(50013, '2024-11-18', 250, 477, 7700.00, 4.05),
(50014, '2024-11-19', 270, 480, 8000.00, 3.90),
(50015, '2024-11-20', 280, 482, 7900.00, -1.25),
(50016, '2024-11-21', 300, 485, 8000.00, 1.27),
(50017, '2024-11-22', 290, 488, 7800.00, -2.50),
(50018, '2024-11-23', 310, 490, 8000.00, 2.82),
(50019, '2024-11-24', 320, 492, 7900.00, -1.25),
(50020, '2024-11-25', 330, 495, 8000.00, 1.27),
(50021, '2024-11-26', 340, 500, 7800.00, -2.50),
(50022, '2024-11-27', 310, 505, 7800.00, 1.28),
(50023, '2024-11-28', 360, 510, 7700.00, -1.28),
(50024, '2024-11-29', 370, 515, 7600.00, -1.30),
(50025, '2024-11-30', 380, 520, 7500.00, -1.32),
(50026, '2024-12-01', 390, 525, 7400.00, -1.33),
(50027, '2024-12-02', 320, 530, 7600.00, 2.70),
(50028, '2024-12-03', 370, 535, 7500.00, -1.32),
(50029, '2024-12-04', 320, 540, 7700.00, 2.67),
(50030, '2024-12-05', 250, 545, 7400.00, -3.88),
(50031, '2024-12-06', 335, 550, 7800.00, 5.41),
(50032, '2024-12-07', 365, 555, 7900.00, 1.28),
(50033, '2024-12-08', 390, 560, 7600.00, -3.80),
(50034, '2024-12-09', 390, 565, 7800.00, 2.63);

-- --------------------------------------------------------

--
-- Table structure for table `items`
--

CREATE TABLE `items` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `image` varchar(100) DEFAULT NULL,
  `price` int(11) DEFAULT NULL,
  `productType` varchar(25) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `items`
--

INSERT INTO `items` (`id`, `name`, `image`, `price`, `productType`) VALUES
(30001, 'Strawberry and Cream Filled Croissant', 'item1.png', 75, 'Puff Pastry'),
(30002, 'Pain au chocolat', 'item2.png', 50, 'Puff Pastry'),
(30003, 'Eclair', 'item3.png', 55, 'Puff Pastry'),
(30004, 'Glazed Doughnut', 'item4.png', 36, 'Puff Pastry'),
(30005, 'Lemon Tart', 'item5.png', 60, 'Tart and Pies'),
(30006, 'Apple Pie', 'item6.png', 60, 'Tart and Pies'),
(30007, 'Blueberry Pie', 'item8.png', 70, 'Tart and Pies'),
(30008, 'Mini Tarts', 'item7.png', 35, 'Tart and Pies'),
(30009, 'Red Velvet Cake', 'item9.png', 65, 'Cakes'),
(30010, 'Carrot Cake', 'item10.png', 65, 'Cakes'),
(30011, 'Chocolate Lava Cake', 'item11.png', 75, 'Cakes'),
(30012, 'Pecan Cake', 'item16.png', 65, 'Cakes'),
(30013, 'Chocolate Chip Cookies', 'item12.png', 40, 'Biscuit and Cookies'),
(30014, 'Gingerbread', 'item13.png', 40, 'Biscuit and Cookies'),
(30015, 'Double Chocolate Brownie', 'item14.png', 45, 'Biscuit and Cookies'),
(30016, 'Cream-filled Scones', 'item15.png', 30, 'Biscuit and Cookies');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `orderID` int(11) NOT NULL,
  `userID` int(11) DEFAULT NULL,
  `total` int(11) DEFAULT NULL,
  `status` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`orderID`, `userID`, `total`, `status`) VALUES
(40001, 20001, 195, 'Pending'),
(40002, 20002, 260, 'Pending');

-- --------------------------------------------------------

--
-- Table structure for table `registration`
--

CREATE TABLE `registration` (
  `userID` int(11) NOT NULL,
  `firstName` varchar(50) NOT NULL,
  `lastName` varchar(50) NOT NULL,
  `gender` varchar(10) NOT NULL,
  `email` varchar(100) NOT NULL,
  `contactNum` varchar(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `registration`
--

INSERT INTO `registration` (`userID`, `firstName`, `lastName`, `gender`, `email`, `contactNum`) VALUES
(20001, 'Ryzza Jane', 'Abrigo', 'Female', 'jaxza.abrigo@gmail.com', '09701787919'),
(20002, 'Maribelle', 'Tomacay', 'Female', 'maribelle.tomacay@gmail.com', '09631692232'),
(20003, 'Anthony Matthew', 'Magsino', 'Male', 'anthony.matt@gmail.com', '09468699963'),
(20004, 'Jhon Jeo', 'Reyes', 'Male', 'jjbreyes@gmail.com', '09171606506');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `userID` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`userID`, `username`, `password`) VALUES
(20001, 'rai', '$2y$10$5Hh1dJLhxYlOLcRQ8eIc/uy5QqHaGu7DNxNIUNCPQ7yPDWqZoXskq'),
(20002, 'belle', '$2y$10$DC6qTR8Sq1HGKwE8jZUTjezpfPSFCmLXN3/Dd4tUaa9iX59qi9EQ.'),
(20003, 'matt', '$2y$10$TRFeLyJeL2aoyqowgR1pCuTcvVwYOykW7tgunCdYJvopLoaP5R.oa'),
(20004, 'jhonjeo', '$2y$10$jXuMyUmMGpX3XTVdoP7RAeC1GTkRyn3UdOBaABBhZEIG8VH647IMy');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin`
--
ALTER TABLE `admin`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `daily_sales`
--
ALTER TABLE `daily_sales`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `items`
--
ALTER TABLE `items`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`orderID`),
  ADD KEY `userID` (`userID`);

--
-- Indexes for table `registration`
--
ALTER TABLE `registration`
  ADD KEY `fk_userID` (`userID`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`userID`);

--
-- AUTO_INCREMENT for users userID
--


--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin`
--
ALTER TABLE `admin`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=60002;

--
-- AUTO_INCREMENT for table `daily_sales`
--
ALTER TABLE `daily_sales`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=50048;

--
-- AUTO_INCREMENT for table `items`
--
ALTER TABLE `items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30024;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `orderID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40003;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`userID`) REFERENCES `users` (`userID`);

--
-- Constraints for table `registration`
--
ALTER TABLE `registration`
  ADD CONSTRAINT `fk_userID` FOREIGN KEY (`userID`) REFERENCES `users` (`userID`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
