-- ------------------------------------------------------
-- BOOK BLAZER - VOLLEDIGE INIT SCRIPT
-- ------------------------------------------------------

CREATE DATABASE IF NOT EXISTS `spotthedifference`;
USE `spotthedifference`;

-- Schakel checks uit om volgorde-fouten bij import te voorkomen
SET FOREIGN_KEY_CHECKS = 0;

-- 1. DIFFICULTY
DROP TABLE IF EXISTS `difficulty`;
CREATE TABLE `difficulty` (
  `difficulty_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(30) NOT NULL,
  `question_count` int NOT NULL,
  `difference_count` int NOT NULL,
  `time_limit_seconds` int NOT NULL,
  PRIMARY KEY (`difficulty_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `difficulty` VALUES (1,'Easy',1,1,30),(2,'Easy 2',1,1,25),(3,'Medium 1',1,1,20),(4,'Medium 2',1,1,15),(5,'Hard',1,1,10);

-- 2. IMAGE
DROP TABLE IF EXISTS `image`;
CREATE TABLE `image` (
  `image_id` int NOT NULL AUTO_INCREMENT,
  `path` varchar(255) NOT NULL,
  `type` enum('original','difference') NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`image_id`)
) ENGINE=InnoDB AUTO_INCREMENT=85 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `image` VALUES (12,'/images/AirportHard.png','original','Airport Hard Before'),(13,'/images/AirportHardAfter.png','difference','Airport Hard After'),(14,'/images/AntiqueImpossible.png','original','Antique Impossible Before'),(15,'/images/AntiqueImpossibleAfter.png','difference','Antique Impossible After'),(16,'/images/ArtMedium.png','original','Art Medium Before'),(17,'/images/ArtMediumAfter.png','difference','Art Medium After'),(18,'/images/BakeryHard.png','original','Bakery Hard Before'),(19,'/images/BakeryHardAfter.png','difference','Bakery Hard After'),(20,'/images/BeachEasy.png','original','Beach Easy Before'),(21,'/images/BeachEasyAfter.png','difference','Beach Easy After'),(22,'/images/CampEasy.png','original','Camp Easy Before'),(23,'/images/CampEasyAfter.png','difference','Camp Easy After'),(24,'/images/CandyInsane.png','original','Candy Insane Before'),(25,'/images/CandyInsaneAfter.png','difference','Candy Insane After'),(26,'/images/ChristmasMedium.png','original','Christmas Medium Before'),(27,'/images/ChristmasMediumAfter.png','difference','Christmas Medium After'),(28,'/images/ClassMedium.png','original','Class Medium Before'),(29,'/images/ClassMediumAfter.png','difference','Class Medium After'),(30,'/images/ConstructionImpossible.png','original','Construction Impossible Before'),(31,'/images/ConstructionImpossibleAfter.png','difference','Construction Impossible After'),(32,'/images/ControllerInsane.png','original','Controller Insane Before'),(33,'/images/ControllerInsaneAfter.png','difference','Controller Insane After'),(34,'/images/FarmEasy.png','original','Farm Easy Before'),(35,'/images/FarmEasyAfter.png','difference','Farm Easy After'),(36,'/images/FlowerHard.png','original','Flower Hard Before'),(37,'/images/FlowerHardAfter.png','difference','Flower Hard After'),(38,'/images/HalloweenMedium.png','original','Halloween Medium Before'),(39,'/images/HalloweenMediumAfter.png','difference','Halloween Medium After'),(40,'/images/JungleEasy.png','original','Jungle Easy Before'),(41,'/images/JungleEasyAfter.png','difference','Jungle Easy After'),(56,'/images/SpaceImpossible.png','original','Space Impossible Before'),(57,'/images/SpaceImpossibleAfter.png','difference','Space Impossible After'),(64,'/images/ZooMedium.png','original','Zoo Medium Before'),(65,'/images/ZooMediumAfter.png','difference','Zoo Medium After'),(66,'/images/easybefore.png','original','Easy Level Before'),(67,'/images/easyafter.png','difference','Easy Level After'),(68,'/images/easy2before.png','original','Easy 2 Before'),(69,'/images/easy2after.png','difference','Easy 2 After'),(70,'/images/mediumbefore.png','original','Medium 1 Before'),(71,'/images/mediumafter.png','difference','Medium 1 After'),(72,'/images/medium2before.png','original','Medium 2 Before'),(73,'/images/medium2after.png','difference','Medium 2 After'),(74,'/images/hardbefore.png','original','Hard Before'),(75,'/images/hardafter.png','difference','Hard After'),(83,'/images/Demo.png','original','Easy Before'),(84,'/images/DemoAfter.png','difference','Easy After');

-- 3. PLAYER
DROP TABLE IF EXISTS `player`;
CREATE TABLE `player` (
  `player_id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  PRIMARY KEY (`player_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `player` VALUES (1,'Arne'),(2,'ArneR'),(3,'Demo'),(4,'Recording'),(5,'TalenTest');

-- 4. ROUND
DROP TABLE IF EXISTS `round`;
CREATE TABLE `round` (
  `round_id` int NOT NULL AUTO_INCREMENT,
  `difficulty_id` int NOT NULL,
  `title` varchar(100) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `original_image_id` int NOT NULL,
  `difference_image_id` int NOT NULL,
  PRIMARY KEY (`round_id`),
  CONSTRAINT `round_ibfk_1` FOREIGN KEY (`difficulty_id`) REFERENCES `difficulty` (`difficulty_id`),
  CONSTRAINT `round_ibfk_2` FOREIGN KEY (`original_image_id`) REFERENCES `image` (`image_id`),
  CONSTRAINT `round_ibfk_3` FOREIGN KEY (`difference_image_id`) REFERENCES `image` (`image_id`)
) ENGINE=InnoDB AUTO_INCREMENT=42 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `round` VALUES (6,3,'Airport Hard','How many children are with the mother',12,13),(7,5,'Antique Impossible','What is the man behind the counter wearing',14,15),(8,2,'Art Medium','How many paintings are in the room ',16,17),(9,3,'Bakery Hard','What is the woman NOT selling',18,19),(10,1,'Beach Easy','What is the child building',20,21),(11,1,'Camp Easy','What were the people eating',22,23),(12,4,'Candy Insane','How many people were in the store ',24,25),(13,2,'Christmas Medium','What holiday are they celebrating ',26,27),(14,2,'Class Medium','What is the favourite fruit of the students',28,29),(15,5,'Construction Impossible','Which machine is on the construction site',30,31),(16,4,'Controller Insane','How many people were in the room',32,33),(17,1,'Farm Easy','Which animal does the farmer NOT have?',34,35),(18,3,'Flower Hard','Which one of these flowers are sold in the store ',36,37),(19,2,'Halloween Medium','What holiday are they celebrating ',38,39),(20,1,'Jungle Easy','What are the three animals in the picture',40,41),(28,5,'Space Impossible','Which planet was on the screen',56,57),(32,2,'Zoo Medium','What food was the zookeeper holding',64,65),(33,1,'Easy Level 1','What color shirt was the boy wearing?',66,67),(34,2,'Easy Level 2','How many balloons were in the picture?',68,69),(35,3,'Medium Level 1','What was the lady holding?',70,71),(36,4,'Medium Level 2','Which shape was on the neon sign?',72,73),(37,5,'Hard Level 1','How many people were in the museum?',74,75),(41,1,'Huis','Hoe veel bloemen staan op de foto?',83,84);

-- 5. QUESTION
DROP TABLE IF EXISTS `question`;
CREATE TABLE `question` (
  `question_id` int NOT NULL AUTO_INCREMENT,
  `round_id` int NOT NULL,
  `text` varchar(255) NOT NULL,
  `text_nl` varchar(500) DEFAULT NULL,
  `text_fr` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`question_id`),
  CONSTRAINT `question_ibfk_1` FOREIGN KEY (`round_id`) REFERENCES `round` (`round_id`)
) ENGINE=InnoDB AUTO_INCREMENT=42 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `question` VALUES (6,6,'How many children are with the mother','Hoeveel kinderen zijn er bij de moeder?','Combien d’enfants sont avec la mère ?'),(7,7,'What is the man behind the counter wearing','Wat draagt de man achter de toonbank?','Que porte l’homme derrière le comptoir ?'),(8,8,'How many paintings are in the room ','Hoeveel schilderijen hangen er in de kamer?','Combien de tableaux y a-t-il dans la pièce ?'),(9,9,'What is the woman NOT selling','Wat verkoopt de vrouw NIET?','Que ne vend pas la femme ?'),(10,10,'What is the child building','Wat bouwt het kind?','Que construit l’enfant ?'),(11,11,'What were the people eating','Wat aten de mensen?','Que mangeaient les gens ?'),(12,12,'How many people were in the store ','Hoeveel mensen waren er in de winkel?','Combien de personnes étaient dans le magasin ?'),(13,13,'What holiday are they celebrating ','Welke feestdag vieren ze?','Quelle fête célèbrent-ils ?'),(14,14,'What is the favourite fruit of the students','Wat is het favoriete fruit van de studenten?','Quel est le fruit préféré des étudiants ?'),(15,15,'Which machine is on the construction site','Welke machine staat op de bouwplaats?','Quelle machine se trouve sur le chantier ?'),(16,16,'How many people were in the room','Hoeveel mensen waren er in de kamer?','Combien de personnes étaient dans la pièce ?'),(17,17,'Which animal does the farmer NOT have?','Welk dier heeft de boer NIET?','Quel animal le fermier n’a-t-il PAS ?'),(18,18,'Which one of these flowers are sold in the store ','Welke van deze bloemen worden in de winkel verkocht?','Laquelle de ces fleurs est vendue dans le magasin ?'),(19,19,'What holiday are they celebrating ','Welke feestdag vieren ze?','Quelle fête célèbrent-ils ?'),(20,20,'What are the three animals in the picture','Welke drie dieren staan op de afbeelding?','Quels sont les trois animaux sur l’image ?'),(28,28,'Which planet was on the screen','Welke planeet stond op het scherm?','Quelle planète était affichée à l’écran ?'),(32,32,'What food was the zookeeper holding','Welk eten hield de dierenverzorger vast?','Quelle nourriture le gardien tenait-il ?'),(33,33,'What color shirt was the boy wearing?','Welke kleur T-shirt droeg de jongen?','De quelle couleur était le T-shirt du garçon ?'),(34,34,'How many balloons were in the picture?','Hoeveel ballonnen waren er op de foto?','Combien de ballons y avait-il sur l’image ?'),(35,35,'What was the lady holding in her left hand?','Wat hield de vrouw in haar linkerhand?','Que tenait la femme dans sa main gauche ?'),(36,36,'What was one of the shapes on the neon signs?','Welke vorm stond op de neontekens?','Quelle vorme figurait sur les néons ?'),(37,37,'How many people were in the museum?','Hoeveel mensen waren er in het museum?','Combien de personnes étaient dans le musée ?'),(41,41,'How many flowers are in the picture','Hoeveel bloemen staan er op de foto?','Combien de fleurs sont sur la foto ?');

-- 6. ANSWEROPTION
DROP TABLE IF EXISTS `answeroption`;
CREATE TABLE `answeroption` (
  `answer_id` int NOT NULL AUTO_INCREMENT,
  `question_id` int NOT NULL,
  `text` varchar(255) NOT NULL,
  `is_correct` tinyint(1) NOT NULL DEFAULT '0',
  `text_nl` varchar(500) DEFAULT NULL,
  `text_fr` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`answer_id`),
  CONSTRAINT `answeroption_ibfk_1` FOREIGN KEY (`question_id`) REFERENCES `question` (`question_id`)
) ENGINE=InnoDB AUTO_INCREMENT=118 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `answeroption` VALUES (16,6,'1',0,'1','1'),(17,6,'2',1,'2','2'),(18,6,'0',0,'0','0'),(19,7,'Glasses',1,'Bril','Lunettes'),(20,7,'Hat',0,'Hoed','Chapeau'),(21,7,'Watch',0,'Horloge','Montre'),(22,8,'2',0,'2','2'),(23,8,'3',0,'3','3'),(24,8,'4',1,'4','4'),(25,9,'Bread',0,'Brood','Pain'),(26,9,'Cake',0,'Cake','Gâteau'),(27,9,'Donut',1,'Donut','Donut'),(28,10,'House',0,'Huis','Maison'),(29,10,'Castle',1,'Kasteel','Château'),(30,10,'Car',0,'Auto','Voiture'),(31,11,'Marshmellows',1,'Marshmallows','Chamallows'),(32,11,'Hotdogs',0,'Hotdogs','Hot-dogs'),(33,11,'Fish',0,'Vis','Poisson'),(34,12,'2',0,'2','2'),(35,12,'3',0,'3','3'),(36,12,'4',1,'4','4'),(37,13,'Halloween',0,'Halloween','Halloween'),(38,13,'Easter',0,'Pasen','Pâques'),(39,13,'Christmas',1,'Kerstmis','Noël'),(40,14,'Orange',0,'Sinaasappel','Orange'),(41,14,'Apple',1,'Appel','Pomme'),(42,14,'Pear',0,'Peer','Poire'),(43,15,'Excavator',1,'Graafmachine','Excavatrice'),(44,15,'Bulldozer',0,'Bulldozer','Bulldozer'),(45,15,'Forklift',0,'Heftruck','Chariot élévateur'),(46,16,'4',0,'4','4'),(47,16,'3',0,'3','3'),(48,16,'2',1,'2','2'),(49,17,'Chicken',0,'Kip','Poulet'),(50,17,'Goat',1,'Geit','Chèvre'),(51,17,'Cow',0,'Koe','Vache'),(52,18,'Sunflower',0,'Zonnebloem','Tournesol'),(53,18,'Orchid',0,'Orchidee','Orchidée'),(54,18,'Rose',1,'Roos','Rose'),(55,19,'Halloween',1,'Halloween','Halloween'),(56,19,'Easter',0,'Pasen','Pâques'),(57,19,'Christmas',0,'Kerstmis','Noël'),(58,20,'Monkey-parrot-tiger',1,'Aap-papegaai-tijger','Singe-perroquet-tigre'),(59,20,'Monkey-snake-tiger',0,'Aap-slang-tijger','Singe-serpent-tigre'),(60,20,'Parrot-Monkey-Jaguar',0,'Papegaai-aap-jaguar','Perroquet-singe-jaguar'),(82,28,'Saturn',0,'Saturnus','Saturne'),(83,28,'Mars',0,'Mars','Mars'),(84,28,'Earth',1,'Aarde','Terre'),(94,32,'Candy',0,'Snoep','Bonbon'),(95,32,'Steak',0,'Steak','Steak'),(96,32,'Bananas',1,'Bananen','Bananes'),(97,33,'Orange',1,'Oranje','Orange'),(98,33,'Purple',0,'Paars','Violet'),(99,33,'Green',0,'Groen','Vert'),(100,34,'2',0,'2','2'),(101,34,'3',1,'3','3'),(102,34,'4',0,'4','4'),(103,35,'A knife',1,'Een mes','Un couteau'),(104,35,'A Fork',0,'Een vork','Une fourchette'),(105,35,'A Spoon',0,'Een lepel','Une cuillère'),(106,36,'A Triangle',0,'Een driehoek','Un triangle'),(107,36,'A Star',1,'Een ster','Une étoile'),(108,36,'A Heart',0,'Een hart','Un cœur'),(109,37,'4',0,'4','4'),(110,37,'6',1,'6','6'),(111,37,'8',0,'8','8'),(115,41,'2',1,'2','2'),(116,41,'3',0,'3','3'),(117,41,'4',0,'4','4');

-- 7. DIFFERENCE
DROP TABLE IF EXISTS `difference`;
CREATE TABLE `difference` (
  `difference_id` int NOT NULL AUTO_INCREMENT,
  `round_id` int NOT NULL,
  `x` int NOT NULL,
  `y` int NOT NULL,
  `width` int NOT NULL,
  `height` int NOT NULL,
  PRIMARY KEY (`difference_id`),
  CONSTRAINT `difference_ibfk_1` FOREIGN KEY (`round_id`) REFERENCES `round` (`round_id`)
) ENGINE=InnoDB AUTO_INCREMENT=42 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `difference` VALUES (6,6,650,175,120,120),(7,7,520,735,120,120),(8,8,500,825,120,120),(9,9,160,200,120,120),(10,10,905,470,120,120),(11,11,112,1085,120,120),(12,12,555,1065,120,120),(13,13,860,815,120,120),(14,14,363,691,120,120),(15,15,480,1100,120,120),(16,16,840,625,120,120),(17,17,285,1225,120,120),(18,18,430,950,120,120),(19,19,150,110,120,120),(20,20,715,915,120,120),(28,28,695,990,120,120),(32,32,815,550,120,120),(33,33,780,1160,120,120),(34,34,655,620,120,120),(35,35,800,180,120,120),(36,36,280,350,120,120),(37,37,150,1250,120,120),(41,41,282,190,100,100);

-- 8. PLAYERROUND
DROP TABLE IF EXISTS `playerround`;
CREATE TABLE `playerround` (
  `player_round_id` int NOT NULL AUTO_INCREMENT,
  `player_id` int NOT NULL,
  `round_id` int NOT NULL,
  `start_time` datetime DEFAULT CURRENT_TIMESTAMP,
  `end_time` datetime DEFAULT NULL,
  `time_spent` int DEFAULT NULL,
  `score` int DEFAULT '0',
  `completed` tinyint(1) DEFAULT '0',
  `correct_questions` int DEFAULT '0',
  `correct_differences` int DEFAULT '0',
  PRIMARY KEY (`player_round_id`),
  CONSTRAINT `playerround_ibfk_1` FOREIGN KEY (`player_id`) REFERENCES `player` (`player_id`),
  CONSTRAINT `playerround_ibfk_2` FOREIGN KEY (`round_id`) REFERENCES `round` (`round_id`)
) ENGINE=InnoDB AUTO_INCREMENT=63 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `playerround` VALUES (20,1,10,'2025-12-15 18:38:30','2025-12-15 18:38:43',13,100,1,0,1),(21,1,11,'2025-12-15 18:38:45','2025-12-15 18:39:03',18,90,1,0,1),(22,1,17,'2025-12-15 18:39:05','2025-12-15 18:39:45',39,10,1,0,1),(23,1,20,'2025-12-15 18:39:46','2025-12-15 18:40:03',17,100,1,0,1),(25,1,33,'2025-12-15 19:33:50','2025-12-15 19:34:04',14,100,1,0,1),(26,1,8,'2025-12-15 19:34:16','2025-12-15 19:34:28',12,100,1,0,1),(27,1,13,'2025-12-15 19:34:30','2025-12-15 19:34:44',13,100,1,0,1),(28,1,14,'2025-12-15 19:34:46',NULL,NULL,0,0,0,0),(29,2,10,'2025-12-16 17:34:35','2025-12-16 17:34:53',17,100,1,0,1),(30,2,11,'2025-12-16 17:34:54','2025-12-16 17:35:06',12,100,1,0,1),(31,2,17,'2025-12-16 17:35:08','2025-12-16 17:38:51',222,60,1,0,1),(32,2,20,'2025-12-16 17:38:53','2025-12-16 17:39:05',12,100,1,0,1),(33,2,33,'2025-12-16 17:39:07','2025-12-16 17:39:19',11,100,1,0,1),(34,2,7,'2025-12-16 17:39:56','2025-12-16 17:40:12',15,100,1,0,1),(35,2,15,'2025-12-16 17:40:13','2025-12-16 17:40:29',15,100,1,0,1),(36,2,28,'2025-12-16 17:40:30','2025-12-16 17:40:49',18,100,1,0,1),(37,2,37,'2025-12-16 17:40:50','2025-12-16 17:41:03',13,90,1,0,1),(38,3,10,'2025-12-16 18:15:56','2025-12-16 18:16:12',15,100,1,0,1),(39,3,11,'2025-12-16 18:16:13','2025-12-16 18:16:37',24,70,1,0,1),(40,3,17,'2025-12-16 18:16:39','2025-12-16 18:16:48',9,100,1,0,1),(41,3,20,'2025-12-16 18:16:50','2025-12-16 18:17:01',11,100,1,0,1),(42,3,33,'2025-12-16 18:17:03','2025-12-16 18:17:13',9,100,1,0,1),(44,4,10,'2025-12-16 18:28:21','2025-12-16 18:28:39',18,100,1,0,1),(45,4,11,'2025-12-16 18:28:41','2025-12-16 18:29:02',20,80,1,0,1),(46,4,17,'2025-12-16 18:29:04','2025-12-16 18:29:13',8,100,1,0,1),(47,4,20,'2025-12-16 18:29:15','2025-12-16 18:29:27',11,100,1,0,1),(48,4,33,'2025-12-16 18:29:28','2025-12-16 18:29:39',10,100,1,0,1),(49,4,41,'2025-12-16 18:31:40','2025-12-16 18:31:51',11,100,1,0,1),(50,5,10,'2026-01-14 20:22:33',NULL,NULL,0,0,0,0),(51,5,10,'2026-01-14 20:23:00',NULL,NULL,0,0,0,0),(52,5,10,'2026-01-14 20:23:21',NULL,NULL,0,0,0,0),(53,5,10,'2026-01-14 20:23:37',NULL,NULL,0,0,0,0),(54,5,10,'2026-01-14 20:27:34',NULL,NULL,0,0,0,0),(55,5,8,'2026-01-14 20:27:59','2026-01-14 20:28:13',14,100,1,0,1),(56,5,13,'2026-01-14 20:28:15',NULL,NULL,0,0,0,0),(57,5,10,'2026-01-14 20:48:58','2026-01-14 20:49:12',13,100,1,0,1),(58,5,11,'2026-01-14 20:49:14','2026-01-14 20:49:27',12,100,1,0,1),(59,5,17,'2026-01-14 20:49:28','2026-01-14 20:49:39',11,100,1,0,1),(60,5,20,'2026-01-14 20:49:41','2026-01-14 20:49:53',11,100,1,0,1),(61,5,33,'2026-01-14 20:49:54','2026-01-14 20:50:08',14,100,1,0,1),(62,5,41,'2026-01-14 20:50:10','2026-01-14 20:50:21',10,100,1,0,1);

-- Heractiveer checks
SET FOREIGN_KEY_CHECKS = 1;