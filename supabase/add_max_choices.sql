-- Incremental: fixed number of items per voter (quantity per option allowed).
-- NULL = feature off. When set (> 0) the voter must allocate exactly this many
-- units across options; each unit is a normal row in `votes`.
ALTER TABLE polls
  ADD COLUMN IF NOT EXISTS max_choices INTEGER
  CHECK (max_choices IS NULL OR max_choices > 0);
