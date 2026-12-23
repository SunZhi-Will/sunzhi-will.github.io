-- 每頁每天的瀏覽次數與不重複人數。path = '*' 是全站合計
CREATE TABLE daily (
  path TEXT NOT NULL,
  day TEXT NOT NULL,
  views INTEGER NOT NULL DEFAULT 0,
  visitors INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (path, day)
) WITHOUT ROWID;
CREATE INDEX daily_day ON daily (day);

-- 每頁累計人次。文章列表一次讀全部，不必加總每日資料
CREATE TABLE totals (
  path TEXT PRIMARY KEY,
  readers INTEGER NOT NULL DEFAULT 0
) WITHOUT ROWID;

-- 去重用。visitor 是每天更換的雜湊，不存 IP，兩天後刪除
CREATE TABLE seen (
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  visitor TEXT NOT NULL,
  PRIMARY KEY (day, path, visitor)
) WITHOUT ROWID;

CREATE TABLE sources (
  day TEXT NOT NULL,
  source TEXT NOT NULL,
  visits INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, source)
) WITHOUT ROWID;

CREATE TABLE comments (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  body TEXT NOT NULL,
  is_author INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved')),
  visitor TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX comments_slug ON comments (slug, status, created_at);
CREATE INDEX comments_status ON comments (status, created_at);
