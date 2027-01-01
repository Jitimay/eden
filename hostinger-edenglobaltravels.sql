
-- Eden Global Travels — export Hostinger
-- Encodage : utf8mb4_unicode_ci
-- Import phpMyAdmin : sélectionner d'abord la base Hostinger, puis Importer ce fichier.
-- Ne pas créer la base depuis ce script : Hostinger la crée déjà dans hPanel.
-- Compte admin : admin@edenglobaltravels.bi

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
DROP TABLE IF EXISTS `agency_gallery`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `agency_gallery` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `caption` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `caption_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `category` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'events',
  `display_order` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `agency_gallery` WRITE;
/*!40000 ALTER TABLE `agency_gallery` DISABLE KEYS */;
INSERT INTO `agency_gallery` (`id`, `caption`, `caption_en`, `image`, `category`, `display_order`) VALUES (1,'Un rendez-vous dans les bureaux d’Eden Global Travels à Bujumbura','A consultation at the Eden Global Travels office in Bujumbura','assets/uploads/gallery/office.webp','office',1),(2,'L’équipe d’Eden Global Travels au bureau de Bujumbura','The Eden Global Travels team at the Bujumbura office','assets/uploads/gallery/team.webp','team',2),(3,'Rencontre avec la presse pour Adventure Brunch Karera au Burundi','Adventure Brunch Karera press event in Burundi','assets/uploads/gallery/press.webp','events',3),(4,'Les joueurs posent avec les couleurs d’Eden au tournoi de beach-volley','Players with Eden’s colours at the beach volleyball tournament','assets/uploads/gallery/athletes.webp','events',4),(5,'Un souvenir du tournoi de beach-volley d’Eden au Burundi','A moment at Eden’s beach volleyball tournament in Burundi','assets/uploads/gallery/volleyball.webp','events',5),(6,'Le terrain de beach-volley avant le tournoi d’Eden au Burundi','The beach volleyball court before Eden’s tournament in Burundi','assets/uploads/gallery/beach.webp','events',6),(7,'Signature lors de la campagne Eden de Karera au Burundi','Signing at the Eden Karera campaign event in Burundi','assets/uploads/gallery/signing.webp','events',7),(8,'Remise d’une distinction en plein air lors d’un événement Eden','An outdoor award presentation at an Eden event','assets/uploads/gallery/award.webp','events',8);
/*!40000 ALTER TABLE `agency_gallery` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `burundi_destinations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `burundi_destinations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name_en` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `slug` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `province` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `short_description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `short_description_en` text COLLATE utf8mb4_unicode_ci,
  `full_description` text COLLATE utf8mb4_unicode_ci,
  `full_description_en` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `photo_credit` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `display_order` int(11) NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `burundi_destinations_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `burundi_destinations` WRITE;
/*!40000 ALTER TABLE `burundi_destinations` DISABLE KEYS */;
INSERT INTO `burundi_destinations` (`id`, `name`, `name_en`, `slug`, `province`, `short_description`, `short_description_en`, `full_description`, `full_description_en`, `image`, `photo_credit`, `display_order`, `is_active`) VALUES (1,'Gitega','Gitega','gitega','Gitega','La capitale du Burundi abrite le Musée national, consacré au patrimoine du pays.','Burundi’s capital is home to the National Museum, which explores the country’s heritage.','La capitale du Burundi abrite le Musée national, consacré au patrimoine du pays.','Burundi’s capital is home to the National Museum, which explores the country’s heritage.','assets/uploads/destinations/burundi-gitega.webp','Burundi.Gitega 36 — Edouard mhg, CC0',1,1),(2,'Réserve de la Rusizi','Rusizi Nature Reserve','rusizi','Bujumbura','Près de Bujumbura, la Rusizi offre un paysage de rivière et de zones humides.','Near Bujumbura, Rusizi is a landscape of river channels and wetlands.','Près de Bujumbura, la Rusizi offre un paysage de rivière et de zones humides.','Near Bujumbura, Rusizi is a landscape of river channels and wetlands.','assets/uploads/destinations/burundi-rusizi.webp','Rusizi NP hippopotamus — Dave Proffer, CC BY 2.0',2,1),(3,'Chutes de Karera','Karera Falls','karera','Rutana','Découvrez les cascades de Karera, dans le sud-est du Burundi.','Discover the Karera waterfalls in southeastern Burundi.','Découvrez les cascades de Karera, dans le sud-est du Burundi.','Discover the Karera waterfalls in southeastern Burundi.','assets/uploads/destinations/karera.webp','La chute de Karera — Danlie, CC BY-SA 4.0',3,1),(4,'Lac Tanganyika','Lake Tanganyika','tanganyika','Rumonge','Explorez les rives burundaises du lac Tanganyika.','Explore the Burundian shores of Lake Tanganyika.','Explorez les rives burundaises du lac Tanganyika.','Explore the Burundian shores of Lake Tanganyika.','assets/uploads/destinations/burundi-tanganyika.webp','Les eaux bleues du lac Tanganyika — Ntahonsigaye, CC BY-SA 4.0',4,1),(5,'Parc national de la Kibira','Kibira National Park','kibira','Kayanza','Au cœur des hautes terres, la Kibira protège une vaste forêt de montagne.','In Burundi’s highlands, Kibira protects a large area of mountain forest.','Au cœur des hautes terres, la Kibira protège une vaste forêt de montagne.','In Burundi’s highlands, Kibira protects a large area of mountain forest.','assets/uploads/destinations/burundi-kibira.webp','La chute sacrée de Nyabihondo et la forêt naturelle de kibira — NZISABIRA Léopold, CC BY-SA 4.0',5,1),(6,'Parc national de la Ruvubu','Ruvubu National Park','ruvubu','Muyinga','La rivière Ruvubu traverse ce parc du nord-est du Burundi.','The Ruvubu River runs through this national park in northeastern Burundi.','La rivière Ruvubu traverse ce parc du nord-est du Burundi.','The Ruvubu River runs through this national park in northeastern Burundi.','assets/uploads/destinations/burundi-ruvubu.webp','Parc national de la RUVUBU — Regis Mugenzi, CC BY-SA 4.0',6,1),(7,'Plantations de thé de Teza','Teza Tea Plantations','teza','Muramvya','Les plantations de thé de Teza couvrent les collines à proximité de la Kibira.','Teza’s tea plantations cover the hills near Kibira National Park.','Les plantations de thé de Teza couvrent les collines à proximité de la Kibira.','Teza’s tea plantations cover the hills near Kibira National Park.','assets/uploads/destinations/burundi-teza.webp','DSC00013 — Thomas Woodtli, CC BY-SA 2.0',7,1),(8,'Sanctuaire de Gishora','Gishora Drum Sanctuary','gishora','Gitega','Près de Gitega, le sanctuaire de Gishora est lié à la tradition des tambours royaux du Burundi.','Near Gitega, the Gishora sanctuary is associated with Burundi’s royal drumming tradition.','Près de Gitega, le sanctuaire de Gishora est lié à la tradition des tambours royaux du Burundi.','Near Gitega, the Gishora sanctuary is associated with Burundi’s royal drumming tradition.','assets/uploads/destinations/burundi-gishora.webp','Les tambourinaires royaux du Burundi — KUBWIMANA Bienvenu, CC BY-SA 4.0',8,1),(9,'Lac Rwihinda','Lake Rwihinda','rwihinda','Kirundo','Près de Kirundo, le lac Rwihinda fait partie des paysages humides du nord du Burundi.','Near Kirundo, Lake Rwihinda is part of the wetland landscapes of northern Burundi.','Près de Kirundo, le lac Rwihinda fait partie des paysages humides du nord du Burundi.','Near Kirundo, Lake Rwihinda is part of the wetland landscapes of northern Burundi.','assets/uploads/destinations/burundi-rwihinda.webp','Au coucher du soleil au lac Rwihinda — NIHEREWENIMANA Richard, CC BY-SA 4.0',9,1);
/*!40000 ALTER TABLE `burundi_destinations` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `campaigns`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `campaigns` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `slug` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `event_date` date DEFAULT NULL,
  `badge_text` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `badge_text_en` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `description` text COLLATE utf8mb4_unicode_ci,
  `description_en` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `status` enum('active','past') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'active',
  `display_order` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `campaigns_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `campaigns` WRITE;
/*!40000 ALTER TABLE `campaigns` DISABLE KEYS */;
INSERT INTO `campaigns` (`id`, `title`, `title_en`, `slug`, `event_date`, `badge_text`, `badge_text_en`, `description`, `description_en`, `image`, `status`, `display_order`) VALUES (1,'Adventure Brunch aux chutes de Karera','Adventure Brunch at Karera Falls','adventure-brunch-karera','2026-07-11','Campagne passée','Past campaign','Annoncée pour le 11 juillet 2026, cette édition proposait de découvrir les chutes de Karera autour d’un programme mêlant aventure, gastronomie, musique et culture.','Advertised for July 11, 2026, this edition invited guests to discover Karera Falls through adventure, dining, music, and culture.','assets/uploads/campaigns/karera.webp','past',1);
/*!40000 ALTER TABLE `campaigns` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `couple_packages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `couple_packages` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `slug` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `price` decimal(10,2) NOT NULL DEFAULT '0.00',
  `currency` varchar(8) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'USD',
  `duration_text` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `duration_text_en` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `highlights` text COLLATE utf8mb4_unicode_ci,
  `highlights_en` text COLLATE utf8mb4_unicode_ci,
  `included_items` text COLLATE utf8mb4_unicode_ci,
  `included_items_en` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `whatsapp_message` text COLLATE utf8mb4_unicode_ci,
  `whatsapp_message_en` text COLLATE utf8mb4_unicode_ci,
  `is_featured` tinyint(1) NOT NULL DEFAULT '0',
  `display_order` int(11) NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `couple_packages_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `couple_packages` WRITE;
/*!40000 ALTER TABLE `couple_packages` DISABLE KEYS */;
INSERT INTO `couple_packages` (`id`, `title`, `title_en`, `slug`, `price`, `currency`, `duration_text`, `duration_text_en`, `highlights`, `highlights_en`, `included_items`, `included_items_en`, `image`, `whatsapp_message`, `whatsapp_message_en`, `is_featured`, `display_order`, `is_active`) VALUES (1,'Kirimiro','Kirimiro','kirimiro',700.00,'USD','2 jours, 1 nuit','2 days, 1 night','Sanctuaire des tambours de Gishora, musée national de Gitega et village batwa.','Gishora Drum Sanctuary, Gitega National Museum and a Batwa village.','Transferts aller-retour, hébergement, photos et assistance. Déjeuner inclus.','Pickup and drop-off, accommodation, photos and assistance. Lunch included.','assets/uploads/packages/kirimiro.webp','Bonjour Eden, je souhaite un devis pour deux personnes pour le circuit Kirimiro.','Hello Eden, please send me a quote for two guests for Kirimiro.',1,1,1),(2,'Imbo Lakeside','Imbo Lakeside','imbo-lakeside',800.00,'USD','2 jours, 1 nuit','2 days, 1 night','Réserve naturelle de Kigwena, pêche sur le lac Tanganyika et plage de Sunstone.','Kigwena Nature Reserve, fishing on Lake Tanganyika and Sunstone Beach Resort.','Transferts aller-retour, hébergement, photos et assistance. Déjeuner inclus.','Pickup and drop-off, accommodation, photos and assistance. Lunch included.','assets/uploads/packages/imbo-lakeside.webp','Bonjour Eden, je souhaite un devis pour deux personnes pour le circuit Imbo Lakeside.','Hello Eden, please send me a quote for two guests for Imbo Lakeside.',1,2,1),(3,'Burunga','Burunga','burunga',700.00,'USD','2 jours, 1 nuit','2 days, 1 night','Source du Nil à Rutovu, chutes de Karera et failles de Nyakazu.','The source of the Nile at Rutovu, Karera Falls and the Nyakazu Faults.','Transferts aller-retour, hébergement, photos et assistance. Déjeuner inclus.','Pickup and drop-off, accommodation, photos and assistance. Lunch included.','assets/uploads/packages/burunga.webp','Bonjour Eden, je souhaite un devis pour deux personnes pour le circuit Burunga.','Hello Eden, please send me a quote for two guests for Burunga.',1,3,1),(4,'Imbo Urban','Imbo Urban','imbo-urban',700.00,'USD','2 jours, 1 nuit','2 days, 1 night','Sites historiques, marché, danse traditionnelle et parc national de la Rusizi.','Historic sites, a market visit, traditional dance and Rusizi National Park.','Transferts aller-retour, hébergement, photos et assistance. Déjeuner inclus.','Pickup and drop-off, accommodation, photos and assistance. Lunch included.','assets/uploads/packages/imbo-urban.webp','Bonjour Eden, je souhaite un devis pour deux personnes pour le circuit Imbo Urban.','Hello Eden, please send me a quote for two guests for Imbo Urban.',0,4,1),(5,'Kibira','Kibira','kibira',600.00,'USD','2 jours, 1 nuit','2 days, 1 night','Exploration du parc national de la Kibira et des plantations de thé de Teza.','Explore Kibira National Park and the tea plantations of Teza.','Transferts aller-retour, hébergement, photos et assistance. Déjeuner inclus.','Pickup and drop-off, accommodation, photos and assistance. Lunch included.','assets/uploads/packages/kibira.webp','Bonjour Eden, je souhaite un devis pour deux personnes pour le circuit Kibira.','Hello Eden, please send me a quote for two guests for Kibira.',0,5,1),(6,'Buyogoma','Buyogoma','buyogoma',600.00,'USD','2 jours, 1 nuit','2 days, 1 night','Randonnée guidée dans le parc national de la Ruvubu, dégustation de produits locaux et récits de la région.','A guided hike in Ruvubu National Park, local food tasting and stories from the region.','Transferts aller-retour, hébergement, photos et assistance.','Pickup and drop-off, accommodation, photos and assistance.','assets/uploads/packages/buyogoma.webp','Bonjour Eden, je souhaite un devis pour deux personnes pour le circuit Buyogoma.','Hello Eden, please send me a quote for two guests for Buyogoma.',0,6,1),(7,'Kiganda','Kiganda','kiganda',700.00,'USD','2 jours, 1 nuit','2 days, 1 night','Sentier de la souveraineté, cérémonie du feu royal, site de Ryarusera, thé de Teza et danse traditionnelle.','The Sovereignty Trail, royal fire ceremony, Ryarusera heritage site, Teza tea plantation and traditional dance.','Transferts aller-retour, hébergement, photos et assistance. Déjeuner inclus.','Pickup and drop-off, accommodation, photos and assistance. Lunch included.','assets/uploads/packages/kiganda.webp','Bonjour Eden, je souhaite un devis pour deux personnes pour le circuit Kiganda.','Hello Eden, please send me a quote for two guests for Kiganda.',0,7,1),(8,'Mugamba','Mugamba','mugamba',500.00,'USD','2 jours, 1 nuit','2 days, 1 night','Randonnée dans les collines, plantations de thé, patrimoine de Kwa Miganda et rencontres avec les communautés locales.','Hike the hills, visit tea plantations, explore Kwa Miganda heritage and meet local communities.','Transferts aller-retour, hébergement, photos et assistance. Déjeuner inclus.','Pickup and drop-off, accommodation, photos and assistance. Lunch included.','assets/uploads/packages/mugamba.webp','Bonjour Eden, je souhaite un devis pour deux personnes pour le circuit Mugamba.','Hello Eden, please send me a quote for two guests for Mugamba.',0,8,1);
/*!40000 ALTER TABLE `couple_packages` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `departures`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `departures` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `destination` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `destination_en` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `departure_date` datetime NOT NULL,
  `return_date` datetime DEFAULT NULL,
  `spots_available` int(11) NOT NULL DEFAULT '0',
  `price` decimal(12,2) NOT NULL DEFAULT '0.00',
  `currency` varchar(8) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'BIF',
  `status` enum('upcoming','past','cancelled') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'upcoming',
  `description` text COLLATE utf8mb4_unicode_ci,
  `description_en` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `display_order` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `departures_status_date` (`status`,`departure_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `departures` WRITE;
/*!40000 ALTER TABLE `departures` DISABLE KEYS */;
/*!40000 ALTER TABLE `departures` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `inquiries`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `inquiries` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `type` enum('devis_circuit','billetterie','voyage_prive','contact') COLLATE utf8mb4_unicode_ci NOT NULL,
  `package_or_region_id` int(10) unsigned DEFAULT NULL,
  `full_name` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `phone` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `travel_date` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `passengers_count` int(10) unsigned DEFAULT NULL,
  `message` text COLLATE utf8mb4_unicode_ci,
  `status` enum('nouveau','en_cours','traite') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'nouveau',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `inquiries_status` (`status`),
  KEY `inquiries_type` (`type`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `inquiries` WRITE;
/*!40000 ALTER TABLE `inquiries` DISABLE KEYS */;
-- Aucune demande client de test n'est exportée.
/*!40000 ALTER TABLE `inquiries` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `pages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `pages` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `slug` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `content` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `content_en` mediumtext COLLATE utf8mb4_unicode_ci,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `pages_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `pages` WRITE;
/*!40000 ALTER TABLE `pages` DISABLE KEYS */;
INSERT INTO `pages` (`id`, `slug`, `title`, `title_en`, `content`, `content_en`, `updated_at`) VALUES (1,'a-propos','À propos','About','Eden Global Travels est une agence de voyage à portée internationale, basée à Bujumbura.','Eden Global Travels is an international-minded travel agency based in Bujumbura.','2027-01-01 21:10:02'),(2,'conditions','Conditions de réservation','Booking terms','Ce texte sera publié après validation par l’agence.','This policy will be published once approved by the agency.','2027-01-01 21:10:02'),(3,'confidentialite','Confidentialité','Privacy','Ce texte sera publié après validation par l’agence.','This policy will be published once approved by the agency.','2027-01-01 21:10:02');
/*!40000 ALTER TABLE `pages` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `services` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `slug` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `short_description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `short_description_en` text COLLATE utf8mb4_unicode_ci,
  `full_description` text COLLATE utf8mb4_unicode_ci,
  `full_description_en` text COLLATE utf8mb4_unicode_ci,
  `icon_or_image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `display_order` int(11) NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `services_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `services` WRITE;
/*!40000 ALTER TABLE `services` DISABLE KEYS */;
INSERT INTO `services` (`id`, `title`, `title_en`, `slug`, `short_description`, `short_description_en`, `full_description`, `full_description_en`, `icon_or_image`, `display_order`, `is_active`) VALUES (1,'Billetterie aérienne','Air Ticketing','billetterie-aerienne','Billets régionaux et internationaux à des tarifs avantageux, vers l’Afrique et le reste du monde.','Regional and international tickets at competitive rates, to destinations across Africa and beyond.','Billets régionaux et internationaux à des tarifs avantageux, vers l’Afrique et le reste du monde.','Regional and international tickets at competitive rates, to destinations across Africa and beyond.','',1,1),(2,'Circuits & forfaits','Tours & Packages','circuits-forfaits','Circuits sur mesure et safaris au Burundi et à l’étranger, pour particuliers, familles et groupes.','Tailor-made tours and safaris in Burundi and abroad, for individuals, families and groups.','Circuits sur mesure et safaris au Burundi et à l’étranger, pour particuliers, familles et groupes.','Tailor-made tours and safaris in Burundi and abroad, for individuals, families and groups.','',2,1),(3,'Assistance visa','Visa Assistance','assistance-visa','Accompagnement professionnel pour vos demandes de visa et formalités de voyage selon votre destination.','Professional guidance through visa applications and travel formalities for your destination.','Accompagnement professionnel pour vos demandes de visa et formalités de voyage selon votre destination.','Professional guidance through visa applications and travel formalities for your destination.','',3,1),(4,'Réservation d’hôtels','Hotel Reservation','reservation-hotels','Réservations au Burundi et à l’étranger, dans un large choix d’hébergements adaptés à vos besoins.','Bookings in Burundi and abroad, across a wide range of accommodations to suit your needs.','Réservations au Burundi et à l’étranger, dans un large choix d’hébergements adaptés à vos besoins.','Bookings in Burundi and abroad, across a wide range of accommodations to suit your needs.','',4,1),(5,'Assistance voyage','Travel Assistance','assistance-voyage','Suivi personnalisé avant, pendant et après votre voyage, où que vous alliez.','Personalized support before, during and after your trip, wherever you travel.','Suivi personnalisé avant, pendant et après votre voyage, où que vous alliez.','Personalized support before, during and after your trip, wherever you travel.','',5,1);
/*!40000 ALTER TABLE `services` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `site_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `site_settings` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `agency_name` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slogan` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slogan_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `hero_title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `hero_title_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `hero_subtitle` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `hero_subtitle_en` text COLLATE utf8mb4_unicode_ci,
  `hero_image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `hero_eyebrow` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `hero_eyebrow_en` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `about_title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `about_title_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `about_description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `about_description_en` text COLLATE utf8mb4_unicode_ci,
  `about_image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `vision` text COLLATE utf8mb4_unicode_ci,
  `vision_en` text COLLATE utf8mb4_unicode_ci,
  `signature` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `signature_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `contact_intro` text COLLATE utf8mb4_unicode_ci,
  `contact_intro_en` text COLLATE utf8mb4_unicode_ci,
  `private_intro` text COLLATE utf8mb4_unicode_ci,
  `private_intro_en` text COLLATE utf8mb4_unicode_ci,
  `address` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `phone_1` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `phone_2` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `email` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `whatsapp_number` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `google_maps_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `maps_embed_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `facebook_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `instagram_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `linkedin_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `x_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `tiktok_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `benefit_1_title` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `benefit_1_title_en` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `benefit_1_text` text COLLATE utf8mb4_unicode_ci,
  `benefit_1_text_en` text COLLATE utf8mb4_unicode_ci,
  `benefit_2_title` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `benefit_2_title_en` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `benefit_2_text` text COLLATE utf8mb4_unicode_ci,
  `benefit_2_text_en` text COLLATE utf8mb4_unicode_ci,
  `benefit_3_title` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `benefit_3_title_en` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `benefit_3_text` text COLLATE utf8mb4_unicode_ci,
  `benefit_3_text_en` text COLLATE utf8mb4_unicode_ci,
  `benefit_4_title` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `benefit_4_title_en` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `benefit_4_text` text COLLATE utf8mb4_unicode_ci,
  `benefit_4_text_en` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `site_settings` WRITE;
/*!40000 ALTER TABLE `site_settings` DISABLE KEYS */;
INSERT INTO `site_settings` (`id`, `agency_name`, `slogan`, `slogan_en`, `hero_title`, `hero_title_en`, `hero_subtitle`, `hero_subtitle_en`, `hero_image`, `hero_eyebrow`, `hero_eyebrow_en`, `about_title`, `about_title_en`, `about_description`, `about_description_en`, `about_image`, `vision`, `vision_en`, `signature`, `signature_en`, `contact_intro`, `contact_intro_en`, `private_intro`, `private_intro_en`, `address`, `phone_1`, `phone_2`, `email`, `whatsapp_number`, `google_maps_url`, `maps_embed_url`, `facebook_url`, `instagram_url`, `linkedin_url`, `x_url`, `tiktok_url`, `benefit_1_title`, `benefit_1_title_en`, `benefit_1_text`, `benefit_1_text_en`, `benefit_2_title`, `benefit_2_title_en`, `benefit_2_text`, `benefit_2_text_en`, `benefit_3_title`, `benefit_3_title_en`, `benefit_3_text`, `benefit_3_text_en`, `benefit_4_title`, `benefit_4_title_en`, `benefit_4_text`, `benefit_4_text_en`) VALUES (1,'Eden Global Travels','Vivez le paradis sur Terre','Discover Paradise on Earth','Le Burundi, au grand air.','Burundi, out in the open.','Des chutes de Karera aux rives du Tanganyika, partez à la découverte du Burundi avec Eden.','From Karera Falls to the shores of Lake Tanganyika, explore Burundi with Eden.','assets/uploads/campaigns/karera.webp','BURUNDI · SORTIES & VOYAGES','BURUNDI · EXPERIENCES & TRIPS','Votre passerelle entre le Burundi et le monde','Your gateway between Burundi and the world','Eden Global Travels est une agence de voyage à portée internationale, basée à Bujumbura. Nous planifions et gérons chaque étape de votre déplacement, que vous voyagiez dans la région, vers un autre continent ou que vous veniez découvrir le Burundi, avec la sécurité, le confort et l’efficacité au cœur de notre service.','Eden Global Travels is an international-minded travel agency based in Bujumbura. We plan and manage every stage of your journey, whether you are flying across the region, travelling to another continent or coming to discover Burundi, with safety, comfort and efficiency at the heart of our service.','assets/uploads/gallery/office.webp','Être le partenaire de confiance qui relie le Burundi au monde : accompagner nos clients dans leurs voyages internationaux en toute sérénité, et accueillir les visiteurs du monde entier pour faire du Burundi une destination incontournable en Afrique.','To be a trusted travel partner connecting Burundi to the world: helping our clients travel internationally with confidence, and welcoming international visitors to discover Burundi as a must-visit destination in Africa.','Votre voyage, votre découverte, notre expertise.','Your Journey, Your Exploration, Our Expertise.','Parlez-nous du service ou du voyage qui vous intéresse.','Tell us about the service or trip you’re interested in.','Parlez-nous du voyage que vous imaginez pour votre famille, votre entreprise ou vos voyageurs, au Burundi ou à l’étranger.','Tell us about the trip you have in mind for your family, company, or travelers, in Burundi or abroad.','Rohero I, Avenue du 18 Septembre – Bujumbura','+257 66 93 08 08','+257 62 44 96 93','edenglobaltravels@gmail.com','25766930808','https://maps.app.goo.gl/ywBSf56wWcktF15EA','https://www.google.com/maps?q=-3.3873583%2C29.3600814&z=17&output=embed','https://www.facebook.com/profile.php?id=61590764172663','https://www.instagram.com/traveledennow/','https://www.linkedin.com/in/eden-global-travels-92bab2386/','https://x.com/TravelEdenNow','https://www.tiktok.com/@edenglobaltravels','Organisation de bout en bout','Door-to-door organization','Du départ au retour, une seule équipe gère l’ensemble de votre voyage.','From departure to return, one team handles your entire trip.','Portée régionale et internationale','Regional and international reach','Billets, hôtels, visas et circuits vers l’Afrique et le reste du monde.','Flights, hotels, visas and tours for destinations in Africa and beyond.','Voyages sur mesure','Tailor-made journeys','Déplacements professionnels, voyages en famille, circuits de groupe et safaris adaptés à vos besoins.','Business trips, family travel, group tours and safaris designed around your needs.','Assistance fiable à chaque étape','Reliable support at every step','Avant, pendant et après votre voyage, pour un déplacement sans stress.','Before, during and after your trip, for a stress-free journey.');
/*!40000 ALTER TABLE `site_settings` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('admin','user') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'user',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` (`id`, `name`, `email`, `password_hash`, `role`, `created_at`) VALUES (1,'Administrateur Eden','admin@edenglobaltravels.bi','$2y$10$hTumQ4e0vZxBxAxRVCRgv.fdGp1M6qSBb.o.n2aPC.uuNL/e86tdS','admin','2027-01-01 21:10:02');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `world_regions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `world_regions` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name_en` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `slug` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tagline` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `tagline_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `description` text COLLATE utf8mb4_unicode_ci,
  `description_en` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `display_order` int(11) NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `world_regions_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `world_regions` WRITE;
/*!40000 ALTER TABLE `world_regions` DISABLE KEYS */;
INSERT INTO `world_regions` (`id`, `name`, `name_en`, `slug`, `tagline`, `tagline_en`, `description`, `description_en`, `image`, `display_order`, `is_active`) VALUES (1,'Afrique','Africa','afrique','Savanes et océan Indien','Savannas and the Indian Ocean','Des savanes d’Afrique de l’Est aux côtes de l’océan Indien.','From East African savannas to the shores of the Indian Ocean.','assets/uploads/regions/africa.webp',1,1),(2,'Asie','Asia','asie','Temples et tropiques','Temples and tropics','Temples, marchés et paysages tropicaux.','Temples, street markets, and tropical landscapes.','assets/uploads/regions/asia.webp',2,1),(3,'Europe','Europe','europe','Capitales et campagne','Capitals and countryside','Capitales historiques, musées et escapades à la campagne.','Historic capitals, museums, and countryside escapes.','assets/uploads/regions/europe.webp',3,1),(4,'Amérique du Nord','North America','amerique-du-nord','Villes et parcs','Cities and parks','Grandes villes, parcs nationaux et routes panoramiques.','Big cities, national parks, and scenic road trips.','assets/uploads/regions/north-america.webp',4,1),(5,'Amérique du Sud','South America','amerique-du-sud','Andes et littoral','Andes and coastline','Des sommets des Andes aux villes animées du littoral.','From Andean peaks to lively coastal cities.','assets/uploads/regions/south-america.webp',5,1),(6,'Océanie','Oceania','oceanie','Côtes et îles','Coasts and islands','Villes portuaires, côtes sauvages et îles du Pacifique.','Harbor cities, wild coastlines, and Pacific islands.','assets/uploads/regions/oceania.webp',6,1);
/*!40000 ALTER TABLE `world_regions` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

