-- ============================================================
-- Barrios Fiesta Coffee: starting data (8 lattes)
-- Run AFTER schema.sql.
-- Davao Durian is stock 0 (sold out: durian season ended in October).
-- Guimaras Mango is stock 3 (low stock).
-- image_url points to the pictures in the images/ folder of this project.
-- ============================================================

insert into products (sku, name, category, description, price, stock, image_url) values
 ('BFC-LUZ-01', 'Baguio Strawberry Spanish Latte', 'luzon',
  'Our Spanish latte layered with La Trinidad strawberry jam from the farms of Benguet.',
  130.00, 20, 'images/baguio-strawberry.jpg'),
 ('BFC-LUZ-02', 'Batangas Barako Batirol Latte', 'luzon',
  'Strong kapeng barako with Batangas tablea, whisked by hand with a wooden batirol.',
  140.00, 15, 'images/batangas-barako.jpg'),
 ('BFC-LUZ-03', 'Bulacan Pastillas Spanish Latte', 'luzon',
  'Sweetened with carabao-milk pastillas de leche from San Miguel, Bulacan.',
  145.00, 12, 'images/bulacan-pastillas.jpg'),
 ('BFC-VIS-01', 'Bohol Ube Kinampay Latte', 'visayas',
  'Made with ube kinampay, the fragrant purple yam Bohol is proud of.',
  145.00, 18, 'images/bohol-ube.jpg'),
 ('BFC-VIS-02', 'Bacolod Muscovado Spanish Latte', 'visayas',
  'Sweetened with dark muscovado sugar from the cane fields of Negros.',
  135.00, 25, 'images/bacolod-muscovado.jpg'),
 ('BFC-VIS-03', 'Guimaras Mango Spanish Latte', 'visayas',
  'Topped with purée of Guimaras mangoes, famous as some of the sweetest in the country.',
  150.00, 3, 'images/guimaras-mango.jpg'),
 ('BFC-MIN-01', 'Davao Durian Spanish Latte', 'mindanao',
  'Creamy Davao durian folded into our Spanish latte. Back when durian season returns.',
  160.00, 0, 'images/davao-durian.jpg'),
 ('BFC-MIN-02', 'Bukidnon Arabica Spanish Latte', 'mindanao',
  'Brewed with arabica beans grown on the slopes of Mt. Kitanglad, Bukidnon.',
  140.00, 22, 'images/bukidnon-arabica.jpg');
