# Chiang Mai 3D

The city of Chiang Mai in your browser: 57,000 buildings, the moat, temples, bridges, Nimman and moving traffic, built from open data.

**Play:** https://chiangmai.lapinalex.ru · **New Year countdown:** https://chiangmai.lapinalex.ru/?newyear=1

![New Year at Nawarat Bridge](docs/newyear.jpg)

## Where it started: traffic

The original idea was a **traffic model of Chiang Mai**: take the real street network, read the city's **traffic cameras** with computer vision to count vehicles, and let people test changes, such as different signal timings, before touching a real junction. The 3D city grew out of the need to show that model to people.

| Part | State |
|---|---|
| Street network, lanes, 70 signalled junctions, 34 signalled pedestrian crossings | done, from OpenStreetMap |
| Traffic model: up to 6,000 vehicles in the city, routes, queues, lane changes, scooters filtering between lanes | works, in a background thread (`src/traffic/`) |
| Opposing green with yielding right turns | works at 25 simple junctions; the 35 with a median still take turns |
| Demand matched to measured city speeds | planned |
| Changing the signals yourself and seeing the queues change | planned |
| **Camera analysis**: vehicle counts from traffic cameras as input to the model | **not started, help wanted** |

Demand, signal timings and driver behaviour are assumptions today, not measurements. The plan is in [docs/traffic-plan.md](docs/traffic-plan.md) (in Russian).

## Run it

Node.js 20 or newer. The packed city data is already in `web/`, so nothing else has to be downloaded.

```bash
npm install
npm run build
npm run serve
```

Then open http://127.0.0.1:8790. `npm run fetch` and `npm run data` rebuild the data from the original sources; that means hundreds of megabytes and is not needed for most changes.

## What is where

- `src/`: the scene (Three.js). `src/traffic/`: the traffic model, no graphics, runs in Node too
- `tools/`: data download, packing and checks
- `web/`: the finished static site, plus two small server functions in `web/api/`

Checks that need only Node: `node tools/traffic.mjs twin`, `node tools/cross.mjs`, `node tools/board.mjs`, `node tools/stat.mjs`, `node tools/pace.mjs`. The browser checks currently expect Edge on Windows with WSL.

## Good things to pick up

1. Camera analysis: find cameras whose terms allow it, count vehicles by type and direction
2. Your street or favourite café: fix its look, height or sign
3. Thai texts: they have not been checked by a native speaker
4. People, sky, puddles, speed on phones
5. Browser checks that run on Linux and macOS

Open an issue or send a pull request, in English, Thai or Russian.

## Licence

The code is under the [MIT licence](LICENSE). **Data, models and textures keep their own licences**: buildings and streets come from OpenStreetMap contributors and Overture Maps (ODbL), and some models are CC BY. The full list with authors is in [SOURCES.md](SOURCES.md). The corner shading is adapted from [openburg](https://github.com/MichaelKokin/openburg) (MIT).
