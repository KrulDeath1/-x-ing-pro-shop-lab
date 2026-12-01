/* Cover strength per ball, 1-5: 5 flagship / top line, 4 high, 3 upper-mid, 2 mid, 1 entry / control.
   Researched 2026-12-01 from each maker's own line-up / tier (site groupings), else retail list price (MSRP) as the
   stand-in, for the current (not discontinued) reactive and urethane balls. Key = "brand|name" in lower case, value =
   [rating, source]. A ball not listed here counts as 3 (the sim's plain cover-type numbers). A shop correction in the
   ball catalog (balls.cover_rating) overrides this. Balls the research couldn't place with confidence are left out. */
export const COVER_RATING = {
  "900 global|vengeance returns": [4,"900 Global higher-perf tier; RB91 hybrid, mid of drop; MSRP $280-300"],
  "900 global|vengeance": [4,"900 Global RB91 solid, med-heavy oil; MSRP ~$260-280"],
  "900 global|viking conquest": [5,"900 Global strongest cover (RB94 solid), MSRP ~$290"],
  "900 global|viking": [4,"900 Global RB90 hybrid; below Viking Conquest; med-heavy oil"],
  "brunswick|alert": [3,"brunswickbowling.com spec: Level High"],
  "brunswick|combat hybrid": [4,"Brunswick site: Level Pro, strength 94"],
  "brunswick|combat solid": [5,"Brunswick site: Level Pro, strength 96 (top)"],
  "brunswick|crown victory": [2,"Brunswick site: Level Advanced"],
  "brunswick|danger zone": [2,"Brunswick site: Level Advanced, strength 68"],
  "brunswick|energize": [4,"Brunswick site: Level Pro"],
  "brunswick|fury emerald/black hybrid": [1,"Brunswick site: Level Affordable, 45"],
  "brunswick|fury orange/red pearl": [1,"Brunswick site: Level Affordable, 45"],
  "brunswick|fury pink/ice/silver pearl": [1,"Brunswick site: Level Affordable, 45"],
  "brunswick|fury purple/blue hybrid": [1,"Brunswick site: Level Affordable, 45"],
  "brunswick|fury red/blue/black hybrid": [1,"Brunswick site: Level Affordable, 45"],
  "brunswick|infinity quest pearl": [3,"Brunswick site: Level High, strength 82"],
  "brunswick|purple rhino pro": [3,"Brunswick site: Level High, strength 64"],
  "brunswick|rhino (pearl, various colors)": [1,"Brunswick site: Rhino Level Affordable, 30"],
  "brunswick|rhino (solid, various colors)": [1,"Brunswick site: Rhino Level Affordable, 30"],
  "brunswick|strategy logic": [4,"Brunswick site: Level Pro, 93; ~$195 street"],
  "brunswick|strategy": [4,"Brunswick site: Level Pro, strength 92"],
  "brunswick|warning alert": [3,"Brunswick site: Level High, strength 74"],
  "dv8|heckler taunt": [3,"bowling.com: High Performance; MSRP $249.99"],
  "dv8|intense collision": [4,"dv8bowling.com $$$$$$ level; MSRP $279.95, HK22C2"],
  "ebonite|game breaker 5 hybrid": [2,"Value line, ~$140-190 retail (price tier)"],
  "ebonite|the great one": [4,"ebonite.com: top-tier performance at lower price than top tier"],
  "ebonite|turbo x pearl": [1,"Turbo X entry line, ~$145 retail"],
  "hammer|axe (various colors)": [1,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|black pearl urethane": [1,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|black widow 2.0 hybrid": [4,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|black widow 3.0 dynasty": [4,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|black widow 3.0": [4,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|black widow mania": [4,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|black widow tour v1": [4,"same HK22 - Aggression Hybrid cover as Black Widow 2.0 Hybrid (4)"],
  "hammer|blacklist": [4,"same HK22C - Cohesion Pearl cover as Black Widow Mania (4)"],
  "hammer|fallout": [5,"same HK22C2 Solid cover as Reckoning (5)"],
  "hammer|full effect": [5,"same HK22C2 Hybrid cover as Zero Mercy Hybrid (5)"],
  "hammer|hammerhead pearl": [3,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|hammerhead": [3,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|nu 2.0": [2,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|ocean vibe": [2,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|purple pearl urethane 78d": [1,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|purple pearl urethane": [2,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|raw hammer black/grey": [1,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|raw hammer black/purple/teal": [1,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|raw hammer blue/black/orange": [1,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|raw hammer red/smoke/black hybrid": [1,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|raw hammer red/white/purple": [1,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|raw hammer smoke/blue/gold": [1,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|reckoning": [5,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|spawn": [5,"same HK22C2 Solid cover as Reckoning (5)"],
  "hammer|special effect": [3,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|zero mercy hybrid": [5,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|zero mercy pearl": [5,"Hammer line tier/anchor; bowling.com pricing"],
  "hammer|zero mercy solid": [5,"Hammer line tier/anchor; bowling.com pricing"],
  "kr strikeforce|rise pearl": [1,"bowling.com: entry-level Launch core/Thrust cover; ~$90-105"],
  "kr strikeforce|rise solid": [1,"bowling.com: entry-level Launch core/Thrust cover; ~$90-105"],
  "motiv|apex jackal": [5,"motivbowling.com price tier $239.99 top"],
  "motiv|ascend (various colors)": [1,"Motiv site: entry-level, $109.99"],
  "motiv|black venom": [3,"motivbowling.com price tier $199.99"],
  "motiv|covert vip exj": [5,"same Leverage HFS cover as Jackal Ghost V2 (5)"],
  "motiv|evoke hysteria": [4,"motivbowling.com price tier $224.99"],
  "motiv|evoke mayhem": [4,"motivbowling.com price tier $224.99"],
  "motiv|forge fuel": [4,"motivbowling.com price tier $224.99"],
  "motiv|frenzy": [2,"motivbowling.com $124.99 (between Ascend and Max Thrill)"],
  "motiv|hyper venom": [3,"motivbowling.com price tier $199.99"],
  "motiv|jackal ghost v2": [5,"motivbowling.com price tier $239.99; bowling.com heavy-oil top"],
  "motiv|jackal onyx": [5,"motivbowling.com price tier $239.99"],
  "motiv|lethal venom": [3,"motivbowling.com price tier $199.99"],
  "motiv|max thrill hybrid": [2,"motivbowling.com $159.99"],
  "motiv|max thrill pearl": [2,"motivbowling.com $159.99"],
  "motiv|max thrill solid": [2,"motivbowling.com Max Thrill series $159.99"],
  "motiv|nebula": [4,"motivbowling.com price tier $224.99"],
  "motiv|orion nebula": [4,"motivbowling.com price tier $224.99"],
  "motiv|primal ghost": [4,"motivbowling.com price tier $219.99; HFS solid"],
  "motiv|raptor pursuit": [4,"motivbowling.com price tier $229.99"],
  "motiv|raptor reign": [4,"motivbowling.com price tier $229.99"],
  "motiv|sigma tour pearl": [4,"motivbowling.com price tier $224.99"],
  "motiv|supra sport": [3,"motivbowling.com price tier $199.99"],
  "motiv|venom hysteria": [3,"motivbowling.com price tier $199.99; control piece"],
  "motiv|venom shock": [3,"motivbowling.com price tier $199.99"],
  "pyramid|antidote pearl": [2,"Pyramid price tier (retail) $105-135"],
  "pyramid|antidote": [2,"Pyramid price tier (retail) $105-135"],
  "pyramid|blood moon evolve": [3,"Pyramid price tier (retail) $149.99"],
  "pyramid|blood moon rising pearl": [2,"same GPS Navigational Pearl cover as Antidote Pearl (2)"],
  "pyramid|enchanted path rising": [1,"Path Rising entry line"],
  "pyramid|force": [2,"same GPS Navigational Solid cover as Antidote (2)"],
  "pyramid|path rising pearl (various colors)": [1,"retail $94.99 entry-level"],
  "pyramid|path rising solid (various colors)": [1,"retail $94.99 entry-level"],
  "pyramid|pathogen plague": [1,"urethane control, $105-135"],
  "pyramid|pathogen x": [2,"same GPS Navigational Pearl cover as Antidote Pearl (2)"],
  "pyramid|pathogen": [2,"Pyramid price tier (retail) $134.99"],
  "radical|deep impact": [5,"radicalbowling.com tier: Top Shelf; HK22C+"],
  "radical|evil eye pearl": [4,"radicalbowling.com tier: Top Shelf; HK22C"],
  "radical|evil eye": [4,"radicalbowling.com tier: Top Shelf; HK22C"],
  "radical|guru oracle pearl": [5,"radicalbowling.com tier: Top Shelf; HK22C+"],
  "radical|intel recon hybrid": [2,"radicalbowling.com tier: Reliable"],
  "radical|intel tour": [2,"radicalbowling.com tier: Reliable; Hyper Control cover"],
  "radical|no doubt hybrid": [3,"radicalbowling.com tier: Reliable Plus"],
  "radical|outer limits black hole": [4,"same HK22C Solid cover as Evil Eye (4)"],
  "radical|revenge pearl": [1,"radicalbowling.com tier: EZ-Use"],
  "radical|revenge solid": [1,"radicalbowling.com tier: EZ-Use"],
  "radical|vexed variant": [5,"radicalbowling.com tier: Top Shelf; HK22C+"],
  "radical|vexed": [5,"radicalbowling.com tier: Top Shelf; HK22C+"],
  "roto grip|hustle glow": [2,"same VTC Hybrid cover as Hustle SOS (2)"],
  "roto grip|hustle m-m (magenta/midnight)": [2,"same VTC Pearl cover as Hustle VP (2)"],
  "roto grip|hustle sos": [2,"bowlersmart: value Hustle line, $115; VTC hybrid"],
  "roto grip|hustle vp": [2,"bowlersmart: value Hustle line, $115-150; VTC pearl"],
  "storm|!q tour 78/u": [1,"stormbowling.com Master line; hard 78D urethane, med-low flare"],
  "storm|!q tour edition": [3,"stormbowling.com Master line; med-low flare"],
  "storm|!q tour sapphire": [3,"stormbowling.com Master line; med-low flare"],
  "storm|alpha crux": [5,"stormbowling.com Premier line; high flare, heavy-oil flagship"],
  "storm|bionic": [3,"stormbowling.com Master line; $175-250"],
  "storm|concept": [5,"stormbowling.com Lab line; ARC Pearl highest COF in Storm lineup"],
  "storm|equinox hybrid": [5,"stormbowling.com Premier line; high flare"],
  "storm|equinox solid": [5,"stormbowling.com Premier line; high flare"],
  "storm|hy-road": [2,"stormbowling.com Thunder line; old R2S Hybrid"],
  "storm|identity b-c-p": [4,"stormbowling.com Premier line; high flare"],
  "storm|identity": [4,"stormbowling.com Premier line; high flare"],
  "storm|ion max pearl": [4,"stormbowling.com Premier line; $190-200"],
  "storm|ion max": [5,"stormbowling.com Premier line; NRG solid, high flare"],
  "storm|ion pro pearl paint the lanes pink": [4,"same NRG Pearl cover as Ion Max Pearl (4)"],
  "storm|ion pro pearl": [4,"stormbowling.com Premier line; medium flare"],
  "storm|ion pro solid": [4,"stormbowling.com Premier line; medium flare, TX-16"],
  "storm|monsoon": [1,"same Reactor Solid cover as Tropical Surge Purple/Navy Solid (1)"],
  "storm|next factor": [5,"stormbowling.com Premier line; high flare, R3S"],
  "storm|phaze ii pearl": [3,"stormbowling.com Master line; med-high flare"],
  "storm|phaze ii": [3,"stormbowling.com Master line; med-high flare"],
  "storm|pitch black": [1,"stormbowling.com Thunder line; Controll urethane"],
  "storm|tropical surge (pearl, various colors)": [1,"stormbowling.com Tropical line; Reactor, entry"],
  "storm|tropical surge black/cherry hybrid": [1,"stormbowling.com Tropical line; Reactor, entry"],
  "storm|tropical surge purple/navy solid": [1,"stormbowling.com Tropical line; Reactor, entry"],
  "storm|typhoon": [2,"stormbowling.com Hot line; medium flare, $124"],
  "swag|apex pearl": [4,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|apex solid": [4,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|assassin pearl": [3,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|black dragon hybrid": [4,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|black dragon pearl": [4,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|black dragon": [4,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|craze hybrid": [2,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|craze pearl": [2,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|craze solid": [2,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|craze tour pearl": [2,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|craze tour solid": [2,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|executioner solid": [5,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|fusion hybrid": [3,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|fusion pearl": [3,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|fusion": [3,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|insanity hybrid": [3,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|insanity pearl": [3,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|judge pearl": [5,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|judge": [5,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|judgement hybrid": [5,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|serpent hybrid": [4,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|unknown solid": [4,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|unreal solid": [4,"bowlersmart SWAG MSRP tier ($169-289)"],
  "swag|unreal": [4,"bowlersmart SWAG MSRP tier ($169-289)"],
};

/* Not rated yet (count as 3): the research couldn't place these with confidence (67, 2026-12-01).
   - 900 Global Portal
   - Brunswick Crown 78U
   - Brunswick Crown Victory Pearl
   - Brunswick Danger Zone Purple Ice
   - DV8 Dark Side Curse
   - DV8 Double Trouble
   - DV8 Heckler Hybrid
   - DV8 Outsider
   - DV8 Smooth Criminal
   - Ebonite Go Time
   - Ebonite Spartan
   - Ebonite Spartan Pearl
   - Ebonite Turbo X NU
   - Elite Predator Xmax
   - HIH Bowling Revelated
   - Hammer Arctic Vibe
   - Hammer Bubblegum Vibe
   - Hammer Deep Ocean Vibe
   - Hammer Effect Tour
   - Hammer Zero Mercy Tour
   - Motiv Shadow Tank
   - Motiv Steel Forge
   - Motiv Supra Clutch
   - Pyramid Blood Moon Rising
   - Pyramid Fortress
   - Pyramid Fortress Endgame
   - Pyramid Fortress Hybrid
   - Pyramid Fortress Solid
   - Pyramid Pathogen Plague Pearl
   - Pyramid Prime Pearl
   - Pyramid Prime Solid
   - Roto Grip Gremlin
   - Roto Grip Gremlin Tour-X
   - Roto Grip Hustle Earth
   - Roto Grip Hustle X-RAY
   - Roto Grip Perfect Gem
   - Roto Grip RST Hyperdrive Pearl
   - Roto Grip Transform Pearl
   - Roto Grip Transformer
   - Roto Grip Wicked Gremlin
   - Roto Grip hyped UP!
   - SWAG Ace
   - SWAG Archive 2.0
   - SWAG Big Bro Top Dog
   - SWAG Blizzard Zero
   - SWAG Buffalo
   - SWAG Geek Meme Sky
   - SWAG Jerk Black Solid
   - SWAG Jerk Orange Pearl
   - SWAG Jerk Pink Hybrid
   - SWAG Joker Maniac
   - SWAG Mad Joker
   - SWAG Pure Fantasy Epic
   - SWAG Royal Diamond
   - SWAG Shield Black/Pink Solid
   - SWAG Shield Purple/Lime Hybrid
   - SWAG Swagger Bomb
   - SWAG Swagger Showoff
   - SWAG XXXmas
   - Storm Rocket A.I.
   - Track Criterion Inverse
   - Track Kinetic Sapphire Ice
   - Track Paragon Fire
   - Track Stealth Mode Hybrid
   - Track Synthesis
   - Track Synthesis Prime
   - Track Theorem Delta
*/
