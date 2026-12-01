-- X-ING Pro Shop Lab: per-ball cover strength rating (1-5), a shop correction of the app's researched rating.
-- Applied to Supabase project yeoraqksuvaohauxvvgt on 2026-12-01 (as migration "ball_cover_rating"), with the owner's OK.
-- Checked before writing (2026-12-01): public.balls had no cover rating column.
-- null = not corrected: the app uses its researched rating (js/cover-rating.js), or 3 for an unrated ball.
-- Scale: 5 flagship, 4 high, 3 upper-mid, 2 mid, 1 entry / control (the maker's line-up / tier).
-- The app reads this column but falls back to fewer columns if it's missing (js/cloud.js), so deploy and migration
-- can go in either order; saving a rating from the admin form needs the column.

alter table public.balls add column if not exists cover_rating smallint check (cover_rating between 1 and 5);
