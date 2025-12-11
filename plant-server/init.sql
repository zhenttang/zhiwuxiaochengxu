-- Plant server initial schema and seed data (MySQL)
SET NAMES utf8mb4;
SET time_zone = "+00:00";

CREATE TABLE IF NOT EXISTS categories (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(128) NOT NULL,
  en_name VARCHAR(128),
  parent_id VARCHAR(64) DEFAULT NULL,
  icon VARCHAR(64),
  created_at DATETIME NULL,
  updated_at DATETIME NULL,
  INDEX idx_parent(parent_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS articles (
  id VARCHAR(64) PRIMARY KEY,
  category_id VARCHAR(64) NOT NULL,
  title VARCHAR(255),
  subtitle VARCHAR(512),
  author VARCHAR(128),
  read_time INT DEFAULT 0,
  difficulty VARCHAR(32),
  sunlight VARCHAR(32),
  cover VARCHAR(512),
  content JSON,
  tags JSON,
  created_at DATETIME NULL,
  updated_at DATETIME NULL,
  INDEX idx_category(category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sponsors (
  id INT PRIMARY KEY,
  name VARCHAR(128),
  amount VARCHAR(32),
  date DATETIME NULL,
  message VARCHAR(255),
  created_at DATETIME NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY,
  nickname VARCHAR(64),
  avatar VARCHAR(255),
  created_at DATETIME NULL,
  updated_at DATETIME NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS bookmarks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  article_id VARCHAR(64) NOT NULL,
  created_at DATETIME NULL,
  INDEX idx_user(user_id),
  INDEX idx_article(article_id),
  UNIQUE KEY uk_user_article(user_id, article_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

DELETE FROM categories;
INSERT INTO categories (id,name,en_name,parent_id,icon,created_at,updated_at) VALUES
('cat_1','多肉植物','Succulents','','🌵','2023-12-01 00:00:00','2023-12-01 00:00:00'),
('sub_1_1','景天科 Crassulaceae','','cat_1','','2023-12-01 00:00:00','2023-12-01 00:00:00'),
('sub_1_2','番杏科 Aizoaceae','','cat_1','','2023-12-01 00:00:00','2023-12-01 00:00:00'),
('sub_1_3','仙人掌 Cactaceae','','cat_1','','2023-12-01 00:00:00','2023-12-01 00:00:00'),
('cat_2','室内观叶','Foliage','','🌿','2023-12-01 00:00:00','2023-12-01 00:00:00'),
('sub_2_1','天南星科 Araceae','','cat_2','','2023-12-01 00:00:00','2023-12-01 00:00:00'),
('sub_2_2','竹芋科 Marantaceae','','cat_2','','2023-12-01 00:00:00','2023-12-01 00:00:00'),
('sub_2_3','蕨类 Ferns','','cat_2','','2023-12-01 00:00:00','2023-12-01 00:00:00'),
('cat_3','花卉百科','Flowers','','🌸','2023-12-01 00:00:00','2023-12-01 00:00:00'),
('sub_3_1','月季 Rose','','cat_3','','2023-12-01 00:00:00','2023-12-01 00:00:00'),
('sub_3_2','绣球 Hydrangea','','cat_3','','2023-12-01 00:00:00','2023-12-01 00:00:00');

DELETE FROM articles;
INSERT INTO articles (id,category_id,title,subtitle,author,read_time,difficulty,sunlight,cover,content,tags,created_at,updated_at) VALUES
('succulent-1','sub_1_1','多肉养护入门：从新手到大神','告别空盆，掌握核心控水逻辑','植物研究所','5','Easy','High','https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=800','[{"type":"text","value":"多肉植物因其可爱的外形和相对简单的养护方式，成为了现代都市人的心头好。但很多人买回家后却发现多肉总是养不活，或者徒长变丑。今天我们就来系统讲讲多肉的养护逻辑。"},{"type":"heading","value":"一、 阳光是核心"},{"type":"text","value":"绝大多数多肉植物原产于干旱、光照充足的地区。如果光照不足，多肉为了寻找光源会拼命长高，导致茎节拉长，叶片稀疏，这就是俗称的\"徒长\"。建议每天至少保持4小时以上的直射光。"},{"type":"image","value":"https://images.unsplash.com/photo-1520302630591-a6e185049243?auto=format&fit=crop&q=80&w=800"},{"type":"heading","value":"二、 控水是关键"},{"type":"text","value":"\"干透浇透\"是多肉浇水的黄金法则。新手最容易犯的错误就是手欠，没事就去喷两下水。其实多肉的叶片本身就储存了大量水分，土壤长期潮湿会导致烂根。"}]','["新手","多肉","控水"]','2025-10-24 00:00:00','2025-10-24 00:00:00'),
('succulent-2','sub_1_1','桃蛋的极致控养指南','如何把桃蛋养得像糖果一样粉嫩圆润？','肉肉大叔','8','Hard','High','https://images.unsplash.com/photo-1509423355108-74d90291ea57?auto=format&fit=crop&q=80&w=800','[{"type":"text","value":"桃蛋（Graptopetalum amethystinum）是多肉界的颜值担当..."}]','["进阶","桃蛋","上色"]','2025-10-28 00:00:00','2025-10-28 00:00:00'),
('monstera-1','sub_2_1','龟背竹开背秘籍','让你的龟背竹叶片硕大如扇，极具北欧风情','绿植达人','3','Medium','Medium','https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800','[{"type":"text","value":"很多花友家里的龟背竹养了很久都不开背，叶子圆圆的虽然也可爱，但总觉得少了点热带风情。其实开背与否主要取决于苗龄和光照。"}]','["龟背竹","室内","观叶"]','2025-11-02 00:00:00','2025-11-02 00:00:00'),
('monstera-2','sub_2_1','彩叶芋品种图鉴','打翻上帝的调色盘，色彩最丰富的观叶植物','园艺周刊','6','Medium','Medium','https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b90?auto=format&fit=crop&q=80&w=800','[{"type":"text","value":"彩叶芋是近年来非常流行的室内观叶植物..."}]','["彩叶芋","图鉴"]','2025-11-05 00:00:00','2025-11-05 00:00:00'),
('fern-1','sub_2_3','鹿角蕨上板教程','把森林挂在墙上，打造立体植物墙','Wild Urban','10','Hard','Low','https://images.unsplash.com/photo-1623520659632-1b1511234479?auto=format&fit=crop&q=80&w=800','[{"type":"text","value":"鹿角蕨是一种附生植物，非常适合上板悬挂..."}]','["蕨类","DIY","造景"]','2025-11-10 00:00:00','2025-11-10 00:00:00');

DELETE FROM sponsors;
INSERT INTO sponsors (id,name,amount,date,message,created_at) VALUES
('1','Alex W.','¥ 50.00','2025-12-01 00:00:00','非常棒的应用，加油！','2025-12-01 00:00:00'),
('2','Sarah J.','¥ 20.00','2025-11-28 00:00:00','UI设计很美，支持一下。','2025-11-28 00:00:00'),
('3','Mike Chen','¥ 100.00','2025-11-25 00:00:00','希望能出更多植物百科。','2025-11-25 00:00:00'),
('4','Lisa','¥ 10.00','2025-11-20 00:00:00','请开发者喝杯咖啡 ☕️','2025-11-20 00:00:00'),
('5','Anonymous','¥ 66.00','2025-11-15 00:00:00','','2025-11-15 00:00:00');

DELETE FROM users;
INSERT INTO users (id,nickname,avatar,created_at,updated_at) VALUES (1,'植物爱好者','',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
