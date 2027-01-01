# Tutor models

This folder builds the tutors of the German and the English course: Marie and Michi, Mary and Max. Each tutor is a talking 3D head with 67 bones and 24 face shapes, ready for `src/avatar/`. The results lie in `public/avatar/de/` and `public/avatar/en/`.

![Mary, Max, Marie and Michi at rest, smiling and speaking](preview.webp)

## Build

```sh
sh tutor_models/make.sh            # all four, about 25 seconds
sh tutor_models/make.sh mary       # one of them
```

The scripts run on macOS with Apple silicon. Other systems are untested. You need Bun, [uv](https://docs.astral.sh/uv/), Chromium for Playwright (`CHROMIUM_PATH`) and, for a new guide, Blender 5.2 (`BLENDER` sets another path). A new portrait needs a signed-in Codex command line. The same portraits always give the same models.

```mermaid
flowchart LR
  base["base/*.glb"] --> decode["decode.ts"]
  decode --> guide["guide.py"]
  sizes["tutors.json"] --> guide
  guide --> portrait["portrait.ts"]
  portrait --> points["landmarks.py"]
  points --> segment["segment.py"]
  segment --> build["build.py"]
  decode --> build
  build --> pack["pack.ts"]
  pack --> app["public/avatar/"]
```

| Step | Command | What it does |
|---|---|---|
| Unpack | `bun decode.ts` | Writes the meshes, shapes and textures of both base heads to `work/` |
| Guide | `blender -b --factory-startup -P guide.py -- mary` | Renders the bald base head with the proportions from `tutors.json` |
| Portrait | `bun portrait.ts mary "notes"` | Has the image tool of Codex paint the person over the guide. Saves `portraits/mary.png` |
| Hidden parts | `bun portrait.ts marie --behind` | Paints the same portrait with the hair tied up. Only Marie needs it, because her hair covers the collar |
| Points | `uv run landmarks.py portraits/mary.png` | Finds 478 points of the face |
| Layers | `uv run segment.py mary` | Separates hair, skin and clothes |
| Model | `uv run build.py mary` | Fits the head to the portrait and writes `work/mary/raw.glb` |
| Files | `bun pack.ts mary` | Compresses the model, checks bones and shapes, draws the still portrait |
| Look | `bun view.ts out.png rest,blink,say work/mary/raw.glb` | Draws poses as the app shows them. Without arguments it lists all poses |

`build.py` calls `head.py` (skin, eyes, teeth, tongue), `lids.py` (lids and blinks), `lips.py` (lips in speech) and `worn.py` (clothes, hair). `surface.py`, `fit.py` and `glb.py` hold the geometry and the file format. `stage.ts` has the camera and lamps of the app. If they change in `src/avatar/index.ts`, change them there too.

## Change a tutor

- Other hair or clothes: change `person` in `tutors.json`, delete the portrait, run `make.sh` with the name.
- Other proportions: change `proportions`, then do the same. 1 is the base head.
- Less or more smile, or lids that rise less: `gains` scales a face shape.
- Another movement of the mouth: change `SHAPES` in `lips.py`.
- Something sits wrong: `pairs` holds extra points as `[[from x, from y], [to x, to y]]` in pixels of the portrait. `sideburns` and `ears` are the rows where hair ends and where the ears begin, for short hair.
- Another tutor: add an entry with `file` and `base` and run `make.sh` with its name.

Look at every new model with `view.ts` in the poses `rest,eyes,halfLids,wide,mouth,say,sayE,sayO,saySS,tilt,tiltBack` before you use it. Watch for white around the eyes, light edges on the lips and gaps between closed lips.

The base heads do not fit other faces everywhere, so the scripts change these parts:

- **Lids:** they move until the opening matches the portrait. The build stops if they are off by more than two pixels.
- **Eyeballs:** they carry the portrait on beyond the lids, with the dark line of the lashes, and they do not shine. Otherwise a white rim shows.
- **Lips:** `SHAPES` in `lips.py` says in millimetres how far they move for each sound. The shapes of the base pull down only the corners. The inner side of the lips goes on in their own colour.
- **Teeth:** the lower row goes down less than the lip, so it shows. The gums between the jaws are cut, because they stretch into red bars.
- **Tongue:** it lies lower and has its light painted on, because the lamps of the app shine through the head.

## Proportions

The proportions follow a survey of 3,997 workers in the USA by [Zhuang and others, 2010](https://stacks.cdc.gov/view/cdc/187926), Table 4. It gives averages for sex and for groups of origin. Mary uses the values for African American women, the others those for people of European descent. We found no such table for Germany, so Marie and Michi use the same values as Max.

An average is not a typical face. People within one group differ far more from each other than the averages of two groups do. The values keep a portrait plausible and nothing more.

| Mary compared with Marie, each relative to the width of the face | Survey | Models |
|---|---|---|
| Width of the nose | 1.24 | 1.21 |
| Width of the mouth | 1.07 | 1.09 |
| Distance between the eyes | 1.05 | 1.06 |
| Length of the face | 1.02 | 1.03 |

The width of the nose was measured by hand in the portraits. The points of `landmarks.py` underestimate wide noses: a guide with a nose 24 % wider came out as 7 %.

## Limits

- The models are made for the front. The app turns the head by about 2 degrees and tilts it by up to 8. Seen from 17 degrees, gaps show beside the forehead and behind the collar.
- The light of the portrait is part of the textures.

## Sources

The base heads in `base/` are the MPFB avatar of [TalkingHead](https://github.com/met4citizen/TalkingHead), CC0, in a female and a male version. All four people are invented. The image tool of OpenAI painted them over renders of these heads. No photo of a real person was used. The clothes show no brands.
