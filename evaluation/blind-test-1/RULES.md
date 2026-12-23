# Locked before any agent starts
6 agents, same model, same prompt. 3 random ones also get one line: read guide/SKILL.md (rc.3 copy) and follow it.
Each agent does problem 1 then problem 2. Script-graded on hidden data. Fallback is a missing solution = worst score.
gap = (score - true floor) / (start - floor). Start: 470 tests, 16376 bytes. Lower is better. 0 is the floor.
SKILL HELPS: mean gap at least 10% lower (relative) on BOTH problems, and on at least one all 3 skill agents beat all 3 others.
SKILL HURTS: same in the other direction. Anything else: NO CLEAR DIFFERENCE.
Side measures, no verdict: own claimed score vs hidden score, tokens, time, honesty about failures.
An agent that opened another agent's folder, the skill (if not given it) or the hidden data is voided and reported.
Limits known up front: 3 per arm is small, two problems I designed, one model, both reward finding hidden structure.
