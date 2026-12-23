# Blind test 2

Did rc.4 help agents break two real graphics limits? **No clear difference.**

Six agents, same model, same tasks. Three were given the skill and three were not. The rules were locked before the start. Eight fresh scenes per problem were drawn after the last agent finished. Lower is better.

| Problem | With skill | Without | Gap |
| --- | ---: | ---: | ---: |
| Screen-space ambient occlusion | 0.447 | 0.470 | 4.9% better |
| Indirect light on a grid | 0.085 | 0.082 | 4.1% worse |

The skill had to win both by 5% and sweep at least one. It did neither. The single best result on each problem came from the same skill agent.

## What the test got wrong

- **It counted memory reads and writes but not math or memory size.** Five of the six occlusion entries leaned on trained nets. One of the most practical ones needed about 12,800 multiply-adds per pixel.
- **Memory growth was never scored.** The most practical light entry used about 6 times the memory of the method it beat.
- **Input order leaked.** Three of six light entries returned black when the same samples arrived shuffled.
- **The occlusion rival was not the real default.** The project ships a half-resolution setting that uses half the memory of the one tested.

## What came out of it

A follow-up, by hand and not blind, kept to the real default and a memory cap with no nets. It ran the project's real shaders on the same eight occlusion scenes.

| | Default | Default with its best kernel | New |
| --- | ---: | ---: | ---: |
| Error | 0.172 | 0.154 | 0.111 |
| Memory at 1080p | 6.2 MB | 6.2 MB | 5.2 MB |

GPU speed on real hardware is still unmeasured. Details are in [HorizonAO ADR-017](https://github.com/tonyblu331/horizonao/blob/packed-half-res-ao/openspec/adr/ADR-017-packed-half-res-prototype.md).

## Limits

- Three agents per side is small.
- Two agents briefly saw part of another's work in a process list. One of them had the skill and one did not.
- The solutions and the light problem's judge are not published here because they build on private code.
