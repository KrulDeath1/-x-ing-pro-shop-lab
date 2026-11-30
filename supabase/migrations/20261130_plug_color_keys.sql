-- X-ING Pro Shop Lab: let the plug color data sync. js/cloud.js KEYS has saved these since the plug colors card, but
-- the allowed-keys check never listed them, so every save was refused and the data stayed on one device.
alter table public.user_store drop constraint if exists user_store_key_check;
alter table public.user_store add constraint user_store_key_check
  check (key in ('layoutlab.bowlers', 'layoutlab.balls', 'xing.calib', 'xing.calibOil', 'layoutlab.mode', 'xing.shop', 'xing.services',
                 'xing.plug.recipes', 'xing.plug.tints', 'xing.plug.settings', 'xing.plug.ballColors'));
