# Ceiling Breaking

Load when a limit looks final, progress is flat or the user wants a shape nobody has tried.

## 1. Take the ceiling apart

Write it in full:

```text
No [kind of method] can [produce this output]
for [these inputs, worst or typical case]
in [this model of the world]
using less than [this cost]
with [this error, certainty and timing].
```

Every bracket is an assumption. Now find what holds it up.

| Support | What to do |
| --- | --- |
| Theorem | Check the proof covers your case. If so, step around it. Never claim to beat it. |
| Conditional result | Attack or avoid the condition. |
| Conjecture | Try to refute it before you try to prove it. |
| Best known result | Nobody has shown it is final. Ask what all the holders have in common. |
| Habit | Ask who measured it, when and on what hardware. |

A shared belief can sound like a theorem. Find the original source and read the exact words.

## 2. Try the doors

| Door | Ask |
| --- | --- |
| Output | Does anyone need all of it? Is a byproduct setting the price? |
| Inputs | Is the bad case real here? What structure is being ignored? |
| Timing | Can the cost be paid earlier, later, once or never? |
| Exactness | What if a small, known error is allowed, or random choice? |
| Knowledge | What if the method could see ahead, ask or remember? |
| Allowed moves | Which operation does the proof assume you cannot use? |
| Order | Must it go one at a time, in this order, by one worker? |
| Space | What if it lived in another basis, dimension or geometry? |
| Measure | Is the cost being counted the cost that hurts? |
| Physics | Which constant is truly fixed, and which is today's part? |

Pick the door with the most upside, not the easiest one. Then ask for the impossible version: a free oracle for one step. If even that does not help much, that step is not the ceiling.

**Open doors in pairs.** A single door may look shut only because a second rule still holds the frame. Before you call a ceiling solid, try each pair. proof-tools.md shows how to do this with a checker, and its example has no single key but two different pairs.

## 3. Make new shapes

A shape is the structure under an idea. Record four things:

- **state:** what it keeps
- **move:** the basic action it repeats
- **trade:** what it spends to save something else
- **breaks:** the assumption it drops

Two ideas with the same four answers are one shape in two outfits.

Moves that change shape:

- **Remove** the central part and see what must replace it.
- **Swap the space.** Points to fields, time to frequency, objects to relations, search to algebra.
- **Uneven it.** Replace equal parts with growing, shrinking or layered ones.
- **Reverse it.** Push instead of pull, end to start, outputs to inputs.
- **Lift it.** Solve a bigger or higher-dimensional problem whose shadow is yours.
- **Break the symmetry** everyone keeps, or **impose** one nobody noticed.
- **Merge** two steps that never belonged together. **Split** one that looks whole.
- **Turn the leftover into the engine.** Use the waste, the noise or the failure case.
- **Stack the losers.** Two shapes that fail in different places may cover each other.

## 4. Keep the search from shrinking

AI search tends to fall into one principle while still looking varied. New wording, new constants and new names are not new shapes.

- Write ideas apart before sharing. Early sharing pulls everyone to the first good one.
- Give each session a different home field and different things it may not use. Ask for short titles first, make the titles differ, then expand.
- Log each try as one JSON line and run `scripts/shapes.mjs`. It counts effective shapes, spots a flat search, lists thin shapes and shows untried pairs.
- When it reports collapse, ban the leading shape for one round and open another door. Raising temperature is a weak fix.
- A new principle handed over as a hint often dies young. Give it its own budget and let it improve against itself first.
- A first try at a new shape is mostly bad sizing. Do not guess the dials. Write a small model of the flow, cost or physics, search in the model, then check on the real judge. If the two disagree, fix that before anything else. The gap is a bug or a discovery.
- Give the design a rule that adapts to conditions. Fixed numbers tuned in one place tend to break in the next.
- Expect the first shape to win the room. In one blind test three agents each found the same hidden structure, built the same shape and proved it best inside its own rules. Two others dropped one of those rules and did better.
- Keep strange failures. Note what they did that nothing else did. They are stepping stones.

```json
{"id":1,"shape":{"state":"flat table","move":"random probe","trade":"time","breaks":"none"},"score":0.41}
```

## 5. Pass the key along

When any ceiling breaks, in your field or far away, ask what the key was. Then list sibling problems held up by the same belief and try the same key at once. Give the agent the full argument, not a summary, and ask it to transfer the approach. A fresh key can open more than one door.

## 6. Assume it already fell

Tell a fresh session the ceiling is broken and ask it to build the proof or example. In one study this framing gave valid proofs in 7 of 8 separate runs, with no tools. The statement there was already known to be true, so the rate does not carry over to open questions.

Run it in three rounds: plan, construct, then attack your own work. Run several sessions that never see each other. Run the mirror too, where the ceiling is said to hold, and compare where each one gets stuck. The place where the mirror proof fails is often the crack.

Guard: this framing invites invented steps. Offer "incomplete, stuck here" as a good answer. Nothing counts until someone outside the session passes section 7.

## 7. Know a real crack from a trick

- **Statement check.** Copy the original claim. Tick each condition against your example. A changed quantifier or an illegal object ends it.
- **Smallest witness.** Shrink the example until a person or a short exact program can check it. Use exact arithmetic where rounding could decide it.
- **Surpass check.** Tune the best rival with a real budget for each setting. Win on every cost that matters. Beating an untuned paper version is a start, not the bar.
- **Growth check.** Test at several sizes and state the crossover. One point is not a new curve.
- **Cost check.** Find where the saving went: average case, memory, setup, energy, people, failures.
- **Dropped work check.** Count everything the method refused, skipped or lost.
- **Claim count.** Each failed claim stays on the record. A retry needs a new lock and fresh data.
- **Name check.** Search for the same shape under other names. Say "novelty not checked" until done.
- **Why check.** Explain the crack in three sentences. If nobody can, keep digging. The reason is often worth more than the result.

## 8. A discovery crew

One agent can run all of this. With several, keep the roles apart:

- **Cartographer** writes the ceiling and its support, with sources.
- **Explorers**, three or more, work alone. Each gets a different door and home field.
- **Grower** takes one odd shape and improves it for a fixed number of tries.
- **Breaker** hunts counterexamples and illegal moves. It never saw the pitch.
- **Archivist** tags shapes, merges twins and names the empty spots.

Let explorers see the archive of shapes only after their first round. Rank ideas by how much they would change if true, times the chance a cheap probe shows it, over cost. Always fund one long shot.

## Ceilings that broke

| Ceiling | What people assumed | The crack |
| --- | --- | --- |
| [Unit distances](https://openai.com/index/model-disproves-discrete-geometry-conjecture/), 1946 to 2026 | Square grids were about as good as it gets | Swapped the number system behind the grid for one with richer symmetry. An AI model found it by building counterexamples. |
| [Hash tables without moving items](https://arxiv.org/abs/2501.02305), 1985 to 2025 | Even random probing was the best simple rule | Uneven layers that shrink. The proven new bound grows far more slowly. |
| [Shortest paths](https://arxiv.org/abs/2504.17033), 2025 | You must sort by distance as you go | Nobody asked for the sorted order. Only the distances were needed. |
| [Sum and product sets](https://arxiv.org/abs/2607.20525), 2026 | One of the two must be nearly as large as possible | Number fields again, as in the unit distance case. One run was handed that proof. Others were told only that a counterexample exists. |

The shape behind them: an unproven belief about the best structure, a byproduct treated as a requirement, or a tool from far away that nobody carried over.

A runnable version of the hash table case is in the repository under `examples/broken-ceiling`. It includes a full run of this method, with three failed claims and what each one taught.

## Honest limits

- One study of AI research agents found that search methods moved ideas around on quality and novelty but did not push the frontier. New ideas alone are not breakthroughs. Growing and testing them is the work.
- Famous wins are picked from many tries. They show a move can work, not how often.
- The doors, shape moves and crew are reasoning tools built from these cases. Their lift inside this skill has not been measured.
