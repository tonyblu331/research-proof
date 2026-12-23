# Blind test 1, 2026-12-22

**Verdict under the locked rules: NO CLEAR DIFFERENCE.** Skill version rc.3.

Six agents, same model and prompt. Three were told to read the skill. Two problems with hidden test data and a computed floor. A script did the grading.

| Problem | Start | Floor | With skill | Without skill |
| --- | ---: | ---: | --- | --- |
| Pooled tests per group | 470 | 142.9 | 183.4, 183.6, 184.1 | 176.2, 179.4, 183.2 |
| Bytes per file | 16,376 | 4,006.1 | 4,022.4, 4,022.6, 4,029.5 | 4,029.1, 4,029.3, 4,029.3 |

- **Pooled tests:** the gap to the floor was 11% larger with the skill. All three agents without it scored better.
- **Files:** the gap was 19% smaller with the skill, but that is about 4 bytes, and one skill agent came last.
- **Cost:** about 195,000 tokens per agent with the skill and 185,000 without.

## Why

- All three skill agents read `SKILL.md` and `ceiling-breaking.md`, then skipped the ceiling note, shape naming, both scripts and growth checks. They said the steps felt slow for the time box.
- On the pooled tests they all built one shape: scan along the hidden order and test blocks in a row. They made it nearly optimal inside that rule and stopped with a gap they could not explain. The best two agents had no skill. They dropped the rule and tested the likeliest person first.
- rc.4 responds with fewer steps and a stop before polishing. That change has not been tested.

## Limits

- Three agents per side is small.
- The problems were too easy to separate them. Every agent found the main structure, and the first task text hinted at it.
- A usage limit cut all six off after about nine minutes. All were resumed with one identical message and a fresh 40 minutes.
- Agent logs were not available. The check for peeking rests on file access times, unchanged inputs, a scan of the submitted code and what the three skill agents said when asked.
- The skill's author ran the test.
