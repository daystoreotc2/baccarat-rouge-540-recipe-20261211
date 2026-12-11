// Baccarat Rouge 540: Write the Home Recipe — make.fun round 8 entry.
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Amber Sugar at Dusk — a home recipe inspired by Baccarat Rouge 540

An original inspired-by blend built only from the scent's public notes, for
personal use. It is not the commercial formula, and it must never be sold or
labelled as Baccarat Rouge 540. Expect the same arc: a saffron-jasmine sparkle
over warm amberwood, settling into spun sugar, cedar and a mossy amber glow.

What you need (perfumery suppliers such as Perfumer's Apprentice, Creating
Perfume or Pell Wall; cedar and fir also from essential-oil shops): a 10 ml
amber glass vial, a 10 ml spray bottle, pipettes or a 0.01 g scale, perfumer's
alcohol (or 190-proof grain alcohol where legal), and the materials below.
Pre-dilutions marked 10% are sold ready-made or made 1 part material to
9 parts DPG.

Concentrate, 10 ml total (ml, with rough drops at ~20 drops/ml):
- Iso E Super, 3.0 ml (60) — the velvety amberwood body
- Hedione, 2.2 ml (44) — airy jasmine radiance
- Ethyl maltol 10% in PG, 1.6 ml (32) — sugar cane / spun sugar
- Ambroxan 10% in DPG, 1.4 ml (28) — ambergris warmth and staying power
- Safraleine 10%, 0.5 ml (10) — saffron's spicy, leathery glow
- Jasmine sambac absolute 10%, 0.4 ml (8) — the real flower over the Hedione
- Fir balsam absolute 10%, 0.3 ml (6) — resinous green depth
- Cedarwood Atlas, neat, 0.3 ml (6) — dry cedar frame
- Evernyl 10%, 0.2 ml (4) — oakmoss effect without oakmoss's allergen load
- DPG, 0.1 ml (2) — tops up to 10 ml

Method, in order:
1. Add the base first (ambroxan, ethyl maltol, Evernyl, fir balsam), then the
   woods and body (cedar, Iso E Super), then Hedione and jasmine, and the
   safraleine last so its spice stays bright. Swirl gently; if anything is
   cloudy, stand the capped vial in warm (not hot) tap water for a few minutes.
2. Rest the concentrate, capped, in the dark for 48 hours to a week. It will
   smell harsh and too sweet at first — that is normal.
3. Dilute to a wearable extrait: 2.0 ml concentrate + 8.0 ml perfumer's
   alcohol in the spray bottle (20%). For a softer eau de parfum use
   1.5 ml + 8.5 ml (15%). Never spray the neat concentrate on skin.
4. Macerate 2–4 weeks in a cool dark cupboard, shaking gently once a day for
   the first week. The saffron softens, the sugar folds into the amber, and
   the jasmine turns luminous. Optional: chill overnight and coffee-filter if
   any haze remains.

Wearing and storing: one or two sprays on pulse points or clothing is plenty —
this style of scent projects far and ambroxan causes nose fatigue, so if you
stop smelling it, do not re-spray; everyone else still can. Do not rub wrists
together. Store upright, away from heat and sunlight; use within about a year.

Safety: patch-test on the inner elbow and wait 24 hours before wearing; stop
if it irritates. Keep off broken skin, away from eyes, children and flames
(the alcohol is flammable), and check each supplier's SDS/IFRA guidance for
its materials — limits vary by supplier and product type, and this home
recipe is not a certified cosmetic. If pregnant or under medical care, ask a
professional first.

Substitutions: Ambrofix or Cetalox for ambroxan; saffron CO2 extract (0.2 ml,
reduce DPG accordingly) for safraleine; Virginia cedarwood for Atlas; Siberian
fir needle oil for fir balsam (greener, less resinous); low-atranol oakmoss
absolute 10% at half the Evernyl amount only if your supplier's IFRA data
allows it.

Troubleshooting: too sweet — cut ethyl maltol by a quarter next batch; too
medicinal — halve the safraleine; too woody/dry — add 0.2 ml Hedione; too
weak — macerate longer before judging, then raise the dilution toward 20%
rather than adding more concentrate to skin; smells flat in week one — wait,
this blend is built to bloom in week three.`;

const target = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), recipe + "\n", "utf8");
process.stdout.write(recipe + "\n");
