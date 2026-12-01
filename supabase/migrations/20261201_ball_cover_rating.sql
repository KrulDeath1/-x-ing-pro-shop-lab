-- X-ING Pro Shop Lab: per-ball cover strength rating (1-5), a shop correction of the app's researched rating.
-- NOT applied yet: apply to Supabase project yeoraqksuvaohauxvvgt only with the owner's OK.
-- null = not corrected: the app uses its researched rating (js/cover-rating.js), or 3 for an unrated ball.
-- Scale: 5 flagship, 4 high, 3 upper-mid, 2 mid, 1 entry / control (the maker's line-up / tier).
-- The app reads this column but falls back to fewer columns if it's missing (js/cloud.js), so deploy and migration
-- can go in either order; saving a rating from the admin form needs the column.

alter table public.balls add column if not exists cover_rating smallint check (cover_rating between 1 and 5);
