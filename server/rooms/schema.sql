-- Logicers Rooms: the D1 tables, written out for reading.
-- Nothing needs to run this file: worker.js makes these same tables itself on its first request
-- (CREATE TABLE IF NOT EXISTS), so deploying from the Cloudflare dashboard needs no command line.
-- What is stored, and nothing else: room codes, chosen names, random browser tokens, scores and
-- guesses with their days, and one tapped reaction per member per day. No address, no email, no
-- cookie, nothing read from the phone.

CREATE TABLE IF NOT EXISTS rooms (
  code  TEXT PRIMARY KEY,   -- letters and digits, the permission that rides in the link:
                            -- 10 of them since the second round, 20 in rooms made before it
  made  TEXT NOT NULL,      -- "YYYYMMDD", for the 60-day tidy-up
  maker TEXT NOT NULL,      -- the maker's token: only this browser can delete the whole room
  last  TEXT                -- "YYYYMMDD": the day the room was last played, written by the nightly tidy-up
                            -- before it deletes old results, so the 60 days are counted from it (31 Dec 2026)
);

CREATE TABLE IF NOT EXISTS members (
  room   TEXT NOT NULL,
  tok    TEXT NOT NULL,     -- a random token the browser drew for itself: the player, without a login
  name   TEXT NOT NULL,     -- the name the duel's window asked for; what the table shows
  folded TEXT NOT NULL,     -- the name lowered and unspaced: two members may not share it
  joined TEXT NOT NULL,     -- "YYYYMMDD": the table says since when someone is in
  PRIMARY KEY (room, tok)
);
CREATE UNIQUE INDEX IF NOT EXISTS members_name ON members (room, folded);

CREATE TABLE IF NOT EXISTS results (
  room  TEXT NOT NULL,
  tok   TEXT NOT NULL,
  game  TEXT NOT NULL,      -- the game's short key: hundred, call, cousin, club, apart, gets, every, o24, energy
  day   TEXT NOT NULL,      -- "YYYYMMDD" by the player's own clock, as the duel counts days
  score REAL NOT NULL,      -- the same number the game puts in its own friend link
  guess REAL,               -- the raw guess, only for the five games whose guess is one number;
                            -- shown to a member only for games they have already sent that day
  PRIMARY KEY (room, tok, game, day)   -- the first result stands: a resend can never double-count
);
CREATE INDEX IF NOT EXISTS results_day ON results (room, day);

CREATE TABLE IF NOT EXISTS caps (
  day TEXT PRIMARY KEY,     -- one counter row per day: at most 300 rooms are made a day, over everyone
  n   INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS reactions (
  room TEXT NOT NULL,
  tok  TEXT NOT NULL,
  day  TEXT NOT NULL,       -- "YYYYMMDD": reactions live and die with the day's board
  r    TEXT NOT NULL,       -- one of the four the board offers; a new tap replaces, the same clears
  PRIMARY KEY (room, tok, day)
);
