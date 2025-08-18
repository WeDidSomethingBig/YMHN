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
-- Table structure for table `preferred_session`
--

DROP TABLE IF EXISTS `preferred_session`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `preferred_session` (
  `is_deleted` bit(1) DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `id` bigint NOT NULL AUTO_INCREMENT,
  `member_id` bigint NOT NULL,
  `session_id` bigint NOT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `ticketing_state` enum('NONE','OWNED','WISH') NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKt1nkk406chi4s3vmto8igb884` (`member_id`),
  KEY `FK663nir6e2us70v6s1gigcbc4a` (`session_id`),
  CONSTRAINT `FK663nir6e2us70v6s1gigcbc4a` FOREIGN KEY (`session_id`) REFERENCES `session` (`id`),
  CONSTRAINT `FKt1nkk406chi4s3vmto8igb884` FOREIGN KEY (`member_id`) REFERENCES `member` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=46 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `preferred_session`
--

LOCK TABLES `preferred_session` WRITE;
/*!40000 ALTER TABLE `preferred_session` DISABLE KEYS */;
INSERT INTO `preferred_session` VALUES (_binary '\0','2025-08-16 12:20:28.546045',10,1,571,'2025-08-16 12:20:28.546054','WISH'),(_binary '\0','2025-08-17 06:29:54.018933',19,1,505,'2025-08-17 06:31:12.515278','OWNED'),(_binary '\0','2025-08-17 06:31:09.286594',20,1,936,'2025-08-17 06:31:09.286600','OWNED'),(_binary '\0','2025-08-17 06:50:40.727414',22,1,877,'2025-08-17 06:50:40.727441','WISH'),(_binary '\0','2025-08-17 06:50:51.540162',23,1,1051,'2025-08-17 06:50:51.540196','WISH'),(_binary '\0','2025-08-17 06:51:08.055626',24,1,991,'2025-08-17 06:51:08.055634','WISH'),(_binary '\0','2025-08-17 06:54:10.069576',26,1,1427,'2025-08-17 06:54:10.069584','WISH'),(_binary '\0','2025-08-17 07:02:46.297304',27,1,3,'2025-08-17 07:02:46.297310','OWNED'),(_binary '\0','2025-08-17 07:08:31.681488',29,1,871,'2025-08-17 07:08:31.681494','OWNED'),(_binary '\0','2025-08-17 07:12:24.878835',31,1,945,'2025-08-17 07:18:59.108414','OWNED'),(_binary '\0','2025-08-17 11:33:41.798500',44,1,112,'2025-08-17 11:33:41.798507','WISH'),(_binary '\0','2025-08-17 11:33:51.368741',45,1,117,'2025-08-17 11:33:51.368747','WISH');
/*!40000 ALTER TABLE `preferred_session` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-18  9:06:25
