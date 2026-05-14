BEGIN TRANSACTION;
-- Create tables
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT
);

CREATE TABLE IF NOT EXISTS memes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  url TEXT
);

CREATE TABLE IF NOT EXISTS captions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT
);

CREATE TABLE IF NOT EXISTS meme_captions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  meme_id INTEGER,
  caption_id INTEGER,
  is_best_match BOOLEAN,
  FOREIGN KEY (meme_id) REFERENCES memes(id),
  FOREIGN KEY (caption_id) REFERENCES captions(id)
);

CREATE TABLE IF NOT EXISTS games (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  score INTEGER,
  completed BOOLEAN ,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS rounds (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id INTEGER,
  meme_id INTEGER,
  selected_caption_id INTEGER,
  score INTEGER,
  start_time INTEGER, -- Unix timestamp in seconds
  FOREIGN KEY (game_id) REFERENCES games(id),
  FOREIGN KEY (meme_id) REFERENCES memes(id),
  FOREIGN KEY (selected_caption_id) REFERENCES captions(id)
);

-- Insert sample users
INSERT OR IGNORE INTO users (username, password) VALUES
('user1', 'password1'),
('user2', 'password2');

-- Insert sample memes
INSERT OR IGNORE INTO memes (id, url) VALUES
(1, '/images/annoying-facebook-girl.jpg'),
(2, '/images/first-world-problems.jpg'),
(3, '/images/futurama-fry.jpg'),
(4, '/images/hipster-kitty.jpg'),
(5, '/images/insanity-wolf.jpg'),
(6, '/images/minecraft.jpg'),
(7, '/images/sad-keanu.jpg'),
(8, '/images/jimmy-mcmillan-rent-too-high.jpg'),
(9, '/images/successful-black-man.jpg'),
(10, '/images/yuno.jpg');


-- Insert sample captions
INSERT OR IGNORE INTO captions (id, text) VALUES
(1, "Posts pretentious quotes all the time Hasn't read a book in 10 years"),
(2, "Leaves facebook open OMG, I've been Hacked"),

(3, "My diamond earrings Keep scratching my iPhone"),
(4, "I wanted a new car but my parents just bought a beach house"),

(5, "Not sure if actually have free time Or just forgetting everything"),
(6, "Not sure if Ipod stopped working Or beginning of a Pink Floyd song"),

(7, "I liked the book before the movie poster became the cover"),
(8, "I ENJOYED RETRO MUSIC BEFORE IT WAS RETRO."),

(9, "Accidentally Bite tongue Chew and swallow"),
(10, "Buy Skyrim. Kill loot and pillage. Then play Skyrim."),

(11, "Buys an emerald for 21 wheat from a villager Got the wheat from his garden"),
(12, "Wear Diamond Armor Play On Peaceful"),

(13, "I love chocolate chip cookies oatmeal raisin..."),
(14, "All I really want is to see a bird. Well. Now i have nothing left to live for"),

(15, "The amount of people that confuse 'to' and 'too' Is two damn high"),
(16, "The number  of pictures becoming memes Is too damn high!!!"),

(17, "I just served three years In the peace Corps"),
(18, "I never knew my father had such a diversified portfolio"),

(19, "Textbooks y u no have CTRL-F"),
(20, "Adam Sandler y u no make good movies anymore"),

(21, "I dropped my Macbook On my other Macbook"),
(22, "Not sure if i like coffee or just coffee flavored sugar milk"),
(23, "Not sure if kids want to see me more or they think i'm dying"),
(24, "If a tree falls in a forest and no one is around to hear it I'd buy the soundtrack"),
(25, "Listens to audiobook on shuffle"),
(26, "Complains about single player being lonely Never talks to another player and lives in solitude on multiplayer servers."),

(27, "'Only 90s kids will remember this!!!'  Born in 1998"),
(28, "Not sure if coming on to me Or reaching deepest layers of friend zone"),
(29, "Not sure if I caught her staring Or if she caught me"),
(30, "Sees someone's laundry in the dryer Takes it before it's cool"),
(31, "found a bear trap tea bag it"),
(32, "Can eat an apple covered in gold Can't eat a melon slice with a fraction of the gold"),

(33, "I have to wake up at 4 AM because I'm going on vacation"),
(34, "Uses hash tags on facebook"),
(35, "Everyone Cheats at Minecraft I only mine with my fists"),
(36, "I don't watch movies I watch films"),
(37, "Gets road head Takes Speed Bumps at Full Speed"),
(38, "Use boat to cross lake swim out to retrieve it"),

(39, "I Reddit so much at work That there is nothing for me to do at home"),
(40, "Everyone on Facebook is fake except me"),
(41, "Not sure if its my wife Or my girlfriend"),
(42, "LINEAR ALGEBRA FINAL Only brings a pen"),
(43, "Post a conservative opinion on reddit"),
(44, "Punch trees and sheep $30 milllion"),

(45, "My cruise ship broke down now we'll be stuck on vacation indefinitely"),
(46, "eats a sandwich posts instagram photo of it "),
(47, "not sure if trash or critical component of something i forgot about "),
(48, "I hated dubstep before it was uncool"),
(49, "I THINK I WILL EXPLORE A LITTLE OVER THERE OH GOD WHERES THE BASE?!"),
(50, "Finally has enough reeds to finish enchanting room. Ends up with 5 stacks of sugar"),

(51, "I get lonely sometimes but I don't really enjoy being around people anymore"),
(52, "The Narwhal bacons at midnight LOL i'm so random"),
(53, "Not sure if something I have done Or something I haven't done "),
(54, "I was an atheist before god didn't exist"),
(55, "Plays paintball Use knife to conserve ammo"),
(56, "These kids Are too damn high"),

(57, "I want to read but my book overheated"),
(58, "OMG U READ MY STATUS?! WHAT A CREEPER"),
(59, "Not sure if co-worker is hot Or just worked here for too long"),
(60, "I downvoted that before it was a repost"),
(61, "Does Calculus Homework In pen"),
(62, "Eats an apple Covered in 154 metric tons of gold."),

(63, "My house is so big wifi signal is weak in my room"),
(64, "Posts picture of her sitting in a tree with a serious face model!"),
(65, "Not sure if safe now Or if tornado destroyed the siren"),
(66, "I played TF2 before it was free"),
(67, "Drive thru restaurant  killed 20 "),
(68, "Can carry over 2300 cubic meters of gold Can't carry 37 maps"),

(69, "I can afford any game I want But don't have any spare time to play it"),
(70, "Favorite Books I hate books"),
(71, "NOT SURE IF DRUNK DRIVER OR IS USING APPLE'S MAPS"),
(72, "The Constitution? I prefer the Articles of Confederation"),
(73, "GO TO BEST BUY ON BLACK FRIDAY JUST TO BROWSE"),
(74, "I'm so hungry i could eat a cow so i do, and i'm still hungry."),

(75, "The United States isn't first on the drop down menu"),
(76, "going to the store better tell everyone"),
(77, "Not sure if roof rack or cop car"),
(78, "I have a pet mole i think you know why"),
(79, "Ran into an ex girlfriend At full speed"),
(80, "Awesome some clay! Never uses");


-- Link memes with captions, ensuring each meme has 2 best match captions
INSERT OR IGNORE INTO meme_captions (id, meme_id, caption_id, is_best_match) VALUES
(1, 1, 1, 1), -- best match
(2, 1, 2, 1), -- best match
(3, 2, 3, 1), -- best match
(4, 2, 4, 1), -- best match
(5, 3, 5, 1), -- best match
(6, 3, 6, 1), -- best match
(7, 4, 7, 1), -- best match
(8, 4, 8, 1), -- best match
(9, 5, 9, 1), -- best match
(10, 5, 10, 1), -- best match
(11, 6, 11, 1), -- best match
(12, 6, 12, 1), -- best match
(13, 7, 13, 1), -- best match
(14, 7, 14, 1), -- best match
(15, 8, 15, 1), -- best match
(16, 8, 16, 1), -- best match
(17, 9, 17, 1), -- best match
(18, 9, 18, 1), -- best match
(19, 10, 19, 1), -- best match
(20, 10, 20, 1), -- best match

(21, 1, 21, 0), -- not best match
(22, 1, 22, 0), -- not best match
(23, 1, 23, 0), -- not best match
(24, 1, 24, 0), -- not best match
(25, 1, 25, 0), -- not best match
(26, 1, 26, 0), -- not best match
(27, 2, 27, 0), -- not best match
(28, 2, 28, 0), -- not best match
(29, 2, 29, 0), -- not best match
(30, 2, 30, 0), -- not best match
(31, 2, 31, 0), -- not best match
(32, 2, 32, 0), -- not best match
(33, 3, 33, 0), -- not best match
(34, 3, 34, 0), -- not best match
(35, 3, 35, 0), -- not best match
(36, 3, 36, 0), -- not best match
(37, 3, 37, 0), -- not best match
(38, 3, 38, 0), -- not best match
(39, 4, 39, 0), -- not best match
(40, 4, 40, 0), -- not best match
(41, 4, 41, 0), -- not best match
(42, 4, 42, 0), -- not best match
(43, 4, 43, 0), -- not best match
(44, 4, 44, 0), -- not best match
(45, 5, 45, 0), -- not best match
(46, 5, 46, 0), -- not best match
(47, 5, 47, 0), -- not best match
(48, 5, 48, 0), -- not best match
(49, 5, 49, 0), -- not best match
(50, 5, 50, 0), -- not best match
(51, 6, 51, 0), -- not best match
(52, 6, 52, 0), -- not best match
(53, 6, 53, 0), -- not best match
(54, 6, 54, 0), -- not best match
(55, 6, 55, 0), -- not best match
(56, 6, 56, 0), -- not best match
(57, 7, 57, 0), -- not best match
(58, 7, 58, 0), -- not best match
(59, 7, 59, 0), -- not best match
(60, 7, 60, 0), -- not best match
(61, 7, 61, 0), -- not best match
(62, 7, 62, 0), -- not best match
(63, 8, 63, 0), -- not best match
(64, 8, 64, 0), -- not best match
(65, 8, 65, 0), -- not best match
(66, 8, 66, 0), -- not best match
(67, 8, 67, 0), -- not best match
(68, 8, 68, 0), -- not best match
(69, 9, 69, 0), -- not best match
(70, 9, 70, 0), -- not best match
(71, 9, 71, 0), -- not best match
(72, 9, 72, 0), -- not best match
(73, 9, 73, 0), -- not best match
(74, 9, 74, 0), -- not best match
(75, 10, 75, 0), -- not best match
(76, 10, 76, 0), -- not best match
(77, 10, 77, 0), -- not best match
(78, 10, 78, 0), -- not best match
(79, 10, 79, 0), -- not best match
(80, 10, 80, 0); -- not best match

-- Insert sample games
INSERT OR IGNORE INTO games (id, user_id, score, completed) VALUES
(1, 1, 15, 1); -- user_id 1 played a game with a score of 150 and completed it

-- Insert sample rounds for games
INSERT OR IGNORE INTO rounds (id, game_id, meme_id, selected_caption_id, score, start_time) VALUES
(1, 1, 1, 1, 5, strftime('%s', 'now') - 3600), -- game_id 1, meme_id 1, caption_id 1, score 50, started 1 hour ago
(2, 1, 2, 3, 5, strftime('%s', 'now') - 1800), -- game_id 1, meme_id 2, caption_id 5, score 50, started 30 minutes ago
(3, 1, 3, 5, 5, strftime('%s', 'now') - 1200); -- game_id 1, meme_id 1, caption_id 2, score 50, started 20 minutes ago

COMMIT;