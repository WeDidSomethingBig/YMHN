-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: YMHN
-- ------------------------------------------------------
-- Server version	8.0.43

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `ticket`
--

DROP TABLE IF EXISTS `ticket`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ticket` (
  `is_deleted` bit(1) DEFAULT NULL,
  `ticket_type` tinyint NOT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `id` bigint NOT NULL AUTO_INCREMENT,
  `member_id` bigint NOT NULL,
  `schedule_id` bigint DEFAULT NULL,
  `session_id` bigint NOT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `code` varchar(255) NOT NULL,
  `discount_type` varchar(255) DEFAULT NULL,
  `img` text,
  `name` varchar(255) NOT NULL,
  `note` varchar(255) DEFAULT NULL,
  `phone_tail` varchar(255) NOT NULL,
  `seat` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKd5t3axsm3pj3mt41qhpkmw9yj` (`member_id`),
  KEY `FKdmmaqgvu0kjjlpsivmgnvurl5` (`schedule_id`),
  KEY `FK5x0dvk4itqbdpu2dxdo02b5f7` (`session_id`),
  CONSTRAINT `FK5x0dvk4itqbdpu2dxdo02b5f7` FOREIGN KEY (`session_id`) REFERENCES `session` (`id`),
  CONSTRAINT `FKd5t3axsm3pj3mt41qhpkmw9yj` FOREIGN KEY (`member_id`) REFERENCES `member` (`id`),
  CONSTRAINT `FKdmmaqgvu0kjjlpsivmgnvurl5` FOREIGN KEY (`schedule_id`) REFERENCES `schedule` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ticket`
--

LOCK TABLES `ticket` WRITE;
/*!40000 ALTER TABLE `ticket` DISABLE KEYS */;
INSERT INTO `ticket` VALUES (_binary '\0',2,'2025-08-17 06:31:09.284088',8,1,26,936,'2025-08-17 06:48:11.215918','149187802','재관람 할인','f8df04d2-d0a9-43c6-9ab8-c132043884b8.jpg','김주희','','1234','R석 1층 J열 11번'),(_binary '\0',0,'2025-08-17 06:31:12.511254',9,1,27,505,'2025-08-17 06:31:12.511265','Y934898223','재관람 쿠폰 소지자 할인 40%(1인1 매)할인','6e224d02-b4fb-4aac-a93b-a59d16c8b31d.jpg','이유리','','1111','R석 1층 A열 014번'),(_binary '\0',0,'2025-08-17 07:02:46.295142',12,1,35,3,'2025-08-17 07:02:46.295148','34719230','일반 구매','09112b64-ac95-4ad6-83ff-6b94de3ee7e8.png','이유리','','1111','1층 SL열 004번'),(_binary '\0',0,'2025-08-17 07:08:31.679450',13,1,41,871,'2025-08-17 07:08:31.679457','24312687','일반 구매','e6142361-2d43-4455-8a76-cf4912108a0b.png','이유리','','1111','R석 1층 A열 008번'),(_binary '\0',0,'2025-08-17 07:09:05.529909',14,1,42,871,'2025-08-17 11:22:25.627789','24312687','일반 구매','33a354eb-901d-4974-a571-0e47d40c146e.png','이유리','','1111','R석 1층 A열 009번');
/*!40000 ALTER TABLE `ticket` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-18  9:06:46
