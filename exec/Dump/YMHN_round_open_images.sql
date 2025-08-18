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
-- Table structure for table `round_open_images`
--

DROP TABLE IF EXISTS `round_open_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `round_open_images` (
  `round_id` bigint NOT NULL,
  `open_info_img` varchar(255) DEFAULT NULL,
  KEY `FKmc8k3h5cfuh7l4b7avsprkl4c` (`round_id`),
  CONSTRAINT `FKmc8k3h5cfuh7l4b7avsprkl4c` FOREIGN KEY (`round_id`) REFERENCES `round` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `round_open_images`
--

LOCK TABLES `round_open_images` WRITE;
/*!40000 ALTER TABLE `round_open_images` DISABLE KEYS */;
INSERT INTO `round_open_images` VALUES (1,'open/16085bba-906f-432a-b03b-e3ccbc073eee.webp'),(1,'open/0ec1f168-ae26-4787-997e-310e5b029c99.webp'),(1,'open/ccd8674e-eda8-4e29-a7bd-515764263164.webp'),(2,'open/cd0e2ceb-1f38-4efc-9c47-314df7d45e72.webp'),(2,'open/708994f2-a295-4f1f-8fd0-ff236f29af6c.webp'),(3,'open/d8b68e51-888a-45ab-9d18-629f2526c8d9.webp'),(3,'open/36e4939e-e750-4dd0-a046-57c475217a0f.webp'),(4,'open/b2e4a6d7-387d-4c31-ae19-e476e8ed7d37.webp'),(5,'open/0a4efcd9-1c15-4fef-9a95-3f1c975423ea.webp'),(5,'open/5a12bfd6-84cb-4675-be9c-6f0e74852f49.webp'),(5,'open/599df42d-5268-4759-915c-a918b4e503d6.webp'),(6,'open/c4854d88-c816-45da-b6e8-40a457302480.webp'),(7,'open/07686ac2-a9d7-4235-b7cc-f014b1037b13.webp'),(8,'open/e94d0939-c7d9-423c-be14-8fe024a64e97.webp'),(8,'open/14e7dc39-90af-4f5c-9c0d-e3b8697e1291.webp'),(8,'open/dbf883b6-9c8c-44ff-bfbb-d4fa96976e14.webp'),(8,'open/b19b9537-3c1f-4e60-8d45-810645a3ef6b.webp'),(9,'open/1d9ed99c-aa65-496f-ab41-1b824d2a949b.webp'),(9,'open/c380c551-9028-473c-b51d-54eac5b58df3.webp'),(10,'open/06aa6b9a-83c5-400b-8a9e-b039e2c49990.webp'),(12,'open/c5b30be7-0926-4019-b1cc-af357945da1b.webp'),(13,'open/3566afdc-4b24-4051-8c00-fb1bd662f142.webp'),(13,'open/1a4a6989-1699-4717-9789-aba094de1946.webp'),(14,'open/5f0ba32a-2af2-44e2-842d-e4f34ba0eaf3.webp'),(14,'open/7c88932d-900d-45e9-ac5f-dda92a980783.webp'),(16,'open/68ff712a-9551-40f6-b205-a29261d8b1b3.webp'),(16,'open/d41a0ad8-60da-4cd4-b7f3-390221560d07.webp'),(17,'open/f8d45cea-bd86-44fb-aec8-58def6285d27.webp'),(17,'open/0302dae8-de0f-4443-ab43-bd036f1e91ca.webp'),(17,'open/0108aed1-bf14-49be-90bc-b01ccbba6457.webp'),(18,'open/8dde6275-6863-4332-ac8f-ef874d6d6667.webp'),(18,'open/de40088a-4fce-46f2-a6c7-292ab0c3d0f1.webp'),(18,'open/1e01050a-37de-4c6e-9090-d8aa07544496.webp'),(19,'open/0ef0918b-27db-4d2f-8fc9-eb2e1df9e937.webp'),(19,'open/7f009264-24cf-4006-81c6-c8bc4f9f8deb.webp'),(19,'open/67e47346-9c46-4633-9379-5f0829435b25.webp'),(20,'open/b3bd2b76-5edc-4982-990e-318960fd0388.webp'),(20,'open/a1cded42-7f6c-42a6-a917-77186432f5d9.webp'),(21,'open/e81123a2-8ac1-46d5-aae6-4e5ffff8d8b9.webp'),(21,'open/2b005561-07fd-482f-8e83-c100f4b53e4d.webp'),(22,'open/b85ea584-7a26-4b6a-a416-b3b2696a8008.webp'),(23,'open/87292c49-7660-4e07-8fb4-ba4f17e551c3.webp'),(24,'open/71b1b6e9-6f78-4d27-a912-f20dbf3d905b.webp'),(24,'open/18cd427f-d261-4855-94b1-9a8be74b554b.webp'),(25,'open/bba9a82a-e71b-4885-9410-ec8a5c3e388d.webp'),(25,'open/a82b14a2-8e34-44f7-8c11-dd219c929f7a.webp'),(26,'open/199c9cfa-7b3a-4343-894a-fd48cf2bc412.webp'),(26,'open/f0e7d59f-e311-4eda-9666-7ed7ebb6695b.webp'),(27,'open/0cac042f-c07a-4606-947a-0d7253ce2315.webp'),(28,'open/109301bc-16d0-4070-98fb-5f84635a3483.webp'),(28,'open/ae4f940d-d808-4060-83c2-5a2c759ef4bc.webp'),(28,'open/8e74c68a-50ea-4779-9f11-98cc00494d1b.webp'),(29,'open/ba493a01-5d4b-488e-9cfb-ccf902c3f574.webp'),(29,'open/49b18dfb-b62a-45bf-900b-e9e59c2ce0f5.webp'),(29,'open/d85b1f8c-1788-444a-b9a4-03b98db55ee0.webp'),(29,'open/8d761643-fad9-4cb8-bcba-72090f88e08c.webp'),(29,'open/275c4571-5293-454c-bfbf-7eb123242a79.webp'),(30,'open/6b19d320-85b3-4a79-9e7b-88f1e26100b0.webp'),(31,'open/e9d5a0a5-32da-4788-9ff7-6dee4f59471e.webp'),(32,'open/88859599-708e-4030-bd1d-72d4ac0be561.webp'),(32,'open/035de6b5-a256-4a05-ac79-438c41110ec9.webp'),(32,'open/664c1ab3-c825-4bcd-8048-763edc7e35c7.webp'),(32,'open/0e944191-e6ee-4836-a75c-0db0b6a047a8.webp'),(33,'open/57a1a39a-9d0d-464c-917d-59b33e0008cc.webp'),(33,'open/163ad1ca-f609-403d-9957-0d326114a98a.webp'),(34,'open/48f7106e-ac4c-4a40-8dc7-a6fe4d3a8d2c.webp'),(35,'open/c242f079-c688-431e-81ce-dbadf0169e3a.webp'),(35,'open/cafa4641-086a-483b-a567-be0f0d60e517.webp'),(36,'open/ad210c41-df60-4dbf-a5f7-a86ecc6afcb5.webp'),(36,'open/e24bf34f-d5d6-478e-b68b-cc266629a3d8.webp'),(37,'open/373ef622-5cba-4036-a785-5fba988557a6.webp'),(38,'open/9e54c7cf-9730-44a8-b86b-f3ea43241ab9.webp'),(38,'open/96360ec6-03c2-404b-897d-e6e486565167.webp'),(39,'open/920968f8-8813-4125-8cb8-9de2a035e680.webp'),(40,'open/7145c9b7-bd4a-4266-b229-dd690a3b8c37.webp'),(40,'open/096ee0a6-024f-4ede-8770-ed4c5fcf99bc.webp'),(40,'open/afe1de12-ae51-4c60-abee-f2aa0a4c8053.webp'),(41,'open/2acc496e-a3ba-4a2a-a9e2-61fc35e7f1a8.webp'),(42,'open/606619c1-ed4b-4ce9-847a-e9f449b1bc0a.webp'),(44,'open/c9cf0766-6651-4b19-99b1-2afab9dc8994.webp'),(46,'open/2f03ea44-2c04-4222-8c43-81399d2a0823.webp'),(46,'open/47bbc139-637c-4bb8-87dc-01bf6db77ec6.webp'),(46,'open/1e5907a4-a7d0-4c3e-b049-f21a2ecda0fa.webp'),(46,'open/5d1874cf-0843-4251-b5dd-08fc73379c0c.webp'),(51,'open/3af9d2a2-cc45-4127-8735-bc86f9cb0769.webp'),(52,'open/1e22eef0-afaf-4e38-924b-d56896d71b41.webp');
/*!40000 ALTER TABLE `round_open_images` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-18  9:06:51
