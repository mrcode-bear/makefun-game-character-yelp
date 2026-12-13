# Build notes — Your Game Character's One-Line Yelp Review of How You Play

Slug: u-azazex-your-game-character-s-one-line-yelp-review-d1c01153
Bounty: https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153
Gate: 1 to 199 characters, one Yelp-style line in the game character's voice.

Entry text:
> ★☆☆☆☆ Died 47 times to the same spike pit, hoards 99 potions 'for the final boss,' skips every cutscene, then blames lag. I respawn; he learns nothing.

## How it was built
- Verified from the make.fun API that the bounty is open, entry_fee is null
  (free), and @gyn-absta had no entry for it yet.
- Read the kit RULES.txt task, gate and judge brief: star-rating energy, one
  concrete player habit, the character's petty voice, a clean landing.
- Folded in a one-star rating, respawn deaths to the same spike pit, potion
  hoarding, skipped cutscenes, blaming lag, and the closing turn.
- Wrote main.ts (Node 22, no dependencies): it writes exactly that text,
  with no trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh.

## Files
- main.ts, LICENSE (MIT), README.md (bounty template; owner mrcode-bear,
  referral code 72g0pjvz), .makefun/owner.json (linked wallet, public
  address only), test.sh, BUILD-NOTES.md.
