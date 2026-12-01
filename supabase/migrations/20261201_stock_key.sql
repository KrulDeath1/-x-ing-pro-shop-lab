-- X-ING Pro Shop Lab: let a pro shop's "we stock it" ball flags sync (next-ball suggestion, Shop plan).
-- js/cloud.js KEYS saves them under 'xing.stock' (a list of ball ids); this widens the allowed-keys check to include it.
alter table public.user_store drop constraint if exists user_store_key_check;
alter table public.user_store add constraint user_store_key_check
  check (key in ('layoutlab.bowlers', 'layoutlab.balls', 'xing.calib', 'xing.calibOil', 'layoutlab.mode', 'xing.shop', 'xing.services',
                 'xing.plug.recipes', 'xing.plug.tints', 'xing.plug.settings', 'xing.plug.ballColors', 'xing.stock'));
