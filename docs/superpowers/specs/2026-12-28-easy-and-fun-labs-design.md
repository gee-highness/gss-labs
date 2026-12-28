# Easy and fun: a plan for all five labs

Status: approved by the owner. Stages 1 to 3 are built (see `TODO.md` for the exact state). No learner or teacher has tried them.

**Aim.** A new person understands the app at first sight, does something interesting within seconds, and wants to try one more thing. Learning the app should take no effort, so all of it goes to the subject.

## 1. What I found

I opened all five apps as a new user on a phone-sized screen (390 x 844) and opened every one of the 337 labs with a script. No real learner has been watched yet; section 8 covers that.

### The age-group trap
You found a real fault. After a choice is made:
- The only way to change it is a button inside a closed line of text, "My topics, Adults, after school: 5 of 5 topics here...". Nothing says it opens.
- With Grade 10 chosen in Genome Lab, that button is **3.2 screens down** even after the line is opened.
- Settings, the obvious place to look, has no way to change it.
- The choice does not even shorten the list: with "Adults" chosen, Genome Lab still lists all 82 labs.
- On the website, one choice changes all five labs, and nothing says so.
- Choosing Maths Literacy in Math Lab **removes the grade** in the other labs I checked (Physics and Geography), and leaves the syllabus box on Math Lab's Learn page **blank**.

### Why it feels cluttered

| | Genome | Math | Physics | Chemistry | Geography |
|---|---|---|---|---|---|
| Places to go in the menu | 10 | 5 | 5 | 5 | 5 |
| Length of the opening page, in phone screens | 7.8 | 5.9 | 4.7 | 4.7 | 6.8 |
| Things to press on that page | 92 | 84 | 64 | 61 | 83 |
| Length of the Learn page, in phone screens | 60 | 40 | 21 | 18 | 5 |

- The first screen asks for an install, a syllabus, a grade and a search. It never says "start here".
- The menu differs between apps. Ages 5 to 9 is a main button in four apps and hidden under More in Genome Lab. The fifth button is More, About or Settings.
- "Labs", "Gene lab" and "Learn" do not tell a newcomer which one to press.
- Geography is the only app with "New here?" help, and it sits below the grade form as four steps to read.

### Why it is not fun

| When a lab opens | Labs, of 337 |
|---|---|
| Nothing can be dragged | 337 |
| Has number boxes to type in | 229 |
| Has a slider | 39 (38 are in Geography) |
| Shows its picture on the first screen | 120 |
| Shows no picture at all until something is pressed, or ever | 107 |
| Is longer than three screens | 25 |
| Reacts when a box is changed | 133, and none in Math |
| Reacts while the control is still moving | 36 (34 in Geography) |

- Most labs read like a form: fill boxes, press Run, read the answer. I checked this by changing one control in every lab after it had settled.
- **The good news:** 182 labs (all of Math, Physics and Chemistry) are drawn by one small engine per app. One change there can make them all react as you touch them. I timed all 182 on a processor slowed six times: every one answered in under 50 milliseconds.
- There is no goal. A learner is not told what to try to make happen.
- Rewards count labs *opened*, and "0 of 82 labs tried" greets a newcomer with a debt.
- "Not yet checked" can appear twice above the experiment. Chemistry hazard tables also push some experiments down.
- Geography has one topic for ages 5 to 9. Genome has 13.

### What is good and stays
The science, the offline use, privacy, readable type, colour contrast, search, the checkpoint questions, the parent report and Little Explorers' big pictures.

## 2. Three ways to do it

| | What | For | Against |
|---|---|---|---|
| A. **Recommended** | One new front, one lab layout and one set of touch controls, shared by all five apps. Labs move over in batches | Every lab improves; each stage can be released; the science is kept | Old and new labs sit side by side for a while |
| B | Join the five apps into one new app | One place for everything | Largest download, breaks installed apps and LMS links, long wait before anyone benefits |
| C | Fix only the faults in section 1 | Quickest | Easier, but no more fun |

C is part of stage 1 of A.

## 3. The layout: understood at first sight

The same four places in every app, in the same order:

| Place | Its one job |
|---|---|
| **Home** | What to do now |
| **Labs** | Find any experiment |
| **Practise** | Lessons, quizzes and exam questions |
| **Me** | My progress, my collection, parent view, settings |

Genome's Gene lab, Inheritance, Evolution, Cancer, Medicine and Data pages become entries in Labs. "Ages 5 to 9" stops being a menu button: it is what the whole app becomes for that age.

### First opening: one question, one tap

```
  Who is learning?
  [picture] Ages 5 to 9
  [picture] Grades 4 to 7
  [picture] Grades 8 to 12, Form 1 to 5
  [picture] Adult
  Just let me look around
  You can change this any time, at the top.
```

One tap goes straight to Home. The exact grade and syllabus are asked later, on Home, and can be skipped.

### Home

```
  Physics Lab                  [ Grade 10 v ]   <- always there, on every page
  ------------------------------------------
  [ large moving picture ]
  Can you make the car stop before the cow?
  [ Play ]
  ------------------------------------------
  Next for you      3 picture cards
  Today's puzzle    What happens if...?
  ------------------------------------------
  Home     Labs     Practise     Me
```

Home fits in two phone screens. No long list, no form, no install banner (it moves to Me and is offered once, after a finished mission).

### Changing the age or grade
- The button at the top always shows the current choice in words. Tap it, tap another: **two taps from any page**.
- A message follows: "Now showing Grade 10. Undo."
- It takes effect everywhere at once: Home, Labs, Practise and Me.
- Labs shows that grade first, then "Show all 82 labs". Nothing is ever locked.
- Progress is kept when the choice changes.
- No age group is ever harder to leave than another. For the first three openings, Home also says "Not you? Change" beside the button.
- **Sharing a phone:** the same button lists the people who use it (a nickname and a picture, kept on the device). Each has their own grade and progress. Nobody has to add a name.
- Maths Literacy, Technical and Additional Maths stay inside Math Lab. Other apps keep the grade.

### Labs and Practise
Topics are closed picture rows (at most eight), not one long list. Search stays on top. Practise opens on "your next lesson", then topics; no page is 60 screens long.

## 4. One layout for every lab

```
  <  Stopping distance                 Start again
  Mission 1 of 3: stop before the cow.
  [ picture that moves as you touch it ]
  Speed   ----o--------  60 km/h
  Road    [ dry ] [ wet ]
  What do you think will happen?  [ stops ] [ hits ]
  ------------------------------------------
  v Why it works     v About this lab
```

1. The goal is one sentence of at most 15 words.
2. The picture and the first control are both on the first screen.
3. The picture changes **while** you move the control. A Run button stays only where chance or time is the point.
4. Sliders, dragging and tapping first. Tapping a slider's number still lets you type an exact value.
5. "Start again" is in the same place in every lab.
6. Sources, syllabus, saving a picture and reporting a mistake go under About this lab. "Not yet checked by a teacher" stays as one short label by the title. **Safety lines are never folded away.**
7. Every drag can also be done by tapping or with a keyboard.

### Eight ways to play
Building 337 separate games would never be finished or consistent. Instead, eight well-made ways to play, and every lab uses one. Once a learner knows one lab, they know all labs of that kind.

| Way to play | What the learner does | Example mission |
|---|---|---|
| Turn and watch | Move a slider, the picture responds | Boil the water without burning out the heater |
| Build it | Drag parts together | Build carbon |
| Sort it | Put things in the right group | Living or not living? |
| Touch the picture | Explore a drawing, then find a part | Find where food enters the blood |
| Move the point | Drag a point on a graph, map or shape | Make the line pass through both stars |
| Run a test | Set up, start, pause, repeat | Can you make the rare gene disappear? |
| Crack the case | Read clues, decide, find out | Which powder is in the jar? |
| Next move | Choose the next step of a calculation; a wrong step shows why | Solve it in four moves |

The full list is in section 9.

## 5. The game

**The loop, about two minutes:** guess, try, see, say why. Guessing first gives every experiment a small moment of suspense.

**Three missions in each lab**
1. *Do it*: make something happen.
2. *Predict it*: call the result before it shows.
3. *Explain it*: today's two checkpoint questions.

| Piece | How it works |
|---|---|
| Three marks per lab | One for each mission, shown on its card |
| A picture that grows | Each topic has a scene that gains colour and life with each mission: a heart starts beating, a city lights up, a reef fills with fish. The DNA strip stays in Genome Lab |
| Collection | Missions uncover fact cards kept in Me. Each fact needs a source like all others |
| Today's puzzle | One "What happens if...?" a day, chosen by the date, so it works offline. Missing a day costs nothing |
| Make your own | After three missions, a learner sets a challenge in that lab ("Can you land it here?") and passes it on as a short code that works offline |
| Play together | Two people, one phone, taking turns to predict |
| Ready for the test | For exam grades: each topic shows what is strong and what to repeat, from practice marks only |
| Finish | A short movement and a true sentence about what was learnt. Off when the phone asks for less movement |

**Left out on purpose:** lost lives, countdowns, coins, adverts, locked labs, public rankings and streaks that punish a missed day. They make people anxious or reward tapping. Today's "days in a row" becomes "days this week".

### For each person

| Who | Their version |
|---|---|
| Ages 5 to 9 | Pictures only, one touch at a time, a sticker for each finished set. No marks, no wrong-answer count. The same "Ages 5 to 9" button stays at the top, so a wrong tap is undone like any other |
| Grades 4 to 7 | Full game, short words, building and sorting first |
| Grades 8 to 12 | Full game, plus Ready for the test |
| Adults | Everyday questions first (loans, medicines, power bills, weather). Quieter rewards, which can be switched off |
| Parents | Me, Parent view: one sentence on the week, one question to ask the child, details below |
| Teachers | Projector view in one tap, a link straight to a lab and mission, and the current worksheets and files |
| Weak or shared phones | Low-end mode, no large new downloads, still works offline |

## 6. Stages
Each stage ends in something you can open and judge.

| Stage | Work | Finished when |
|---|---|---|
| **0. Try it first** | A throwaway clickable model of the first question, Home, the grade button and one real mission, for a phone. It is not built into the apps | You have used it and said what is dull or confusing. The plan changes before the apps do |
| **1. Alive and unblocked** | **Bring labs to life:** in Math, Physics and Chemistry the result moves with the control, with sliders and no need to press Run; the same in Genome labs that only calculate. Geography already has sliders; its version becomes the shared one. **End the trap:** grade button at the top of all apps; two-tap change with Undo; the grade really shortens the list; both Maths Literacy faults; install banner moved; "Start again" in every lab | 182 labs react while you slide, the trap is gone in all five apps, and tests prove both |
| **2. New front** | Bring the front-end files that have drifted apart (Learn, Family, Display, Explorers) back to one shared copy. Then the four places, first question, Home, closed topics, short Practise | All five apps have the same menu; Home fits two screens |
| **3. Ten showpiece labs** | Two in each subject, covering all eight ways to play, with missions | You and five learners try them. **We do not go on until they are fun** |
| **4. The game** | Growing scenes, collection, today's puzzle, play together | Rewards only come from missions |
| **5. All other labs** | You mark up `docs/MISSIONS.md` for one subject, then I build it in batches, weakest first: Chemistry (36 of 52 open without a picture), Math (37 of 75), Physics (19 of 55), Genome (10 of 82), Geography (5 of 73) | Every lab passes the checks in section 7 |
| **6. Youngest and adults** | More topics for ages 5 to 9, Geography first; everyday adult missions; parent and teacher views | Each group has a full Home |

**Showpiece labs:** Genome `dna` (build), `selection` (run a test); Math `lines` (move the point), `equations` (next move); Physics `circuits` (build), `projectile` (run a test); Chemistry `metalsort` (sort), `iontests` (crack the case); Geography `rivers` (turn and watch), `southafrica` (touch the picture).

## 7. How we will know
A new test, `scripts/check_ease.cjs`, opens every lab on every push. It is what stops the clutter returning.

| Check | Today | Target |
|---|---|---|
| Taps to change grade | Hidden | 2, from any page |
| Main places in the menu | 5 to 10, different | 4, the same |
| Opening page | 4.7 to 7.8 screens | 2 at most |
| Labs with their picture on the first screen | 120 of 337 | All, except tools |
| Labs you control by touch, not only typing | Few outside Geography | All, except tools |
| Labs with three missions | 0 | All, except tools |
| Labs longer than three screens | 25 | 0 |
| Accessibility scan | In the current test for every tab and lab | Passes |

## 8. Your score
A test can show that the app is tidy. Only people can show that it is fun, so the score stays yours: you score the apps again after each stage, and the lowest mark decides what is fixed next.

After stages 2 and 3, five people who have never seen the app try it (a child with a parent, two learners, an adult and a teacher). Without help:
- each says what the app is for within 10 seconds;
- each finishes a mission within a minute of opening;
- each changes the grade when asked;
- at least four of five choose to start a second lab without being told.

## 9. Every lab, its way to play and its missions
`docs/MISSIONS.md` lists all 337 labs. Each has a way to play, something to make happen and something to predict. The six marked "Tool" are not lessons: they get the new layout but no missions. That file replaces the earlier list made from titles.

## 10. Rules this changes
Approving this plan changes four rules in `docs/DESIGN.md`:
- Picture cards are allowed on Home and in Labs ("no grid of matching cards" stays for everything else).
- Ages 5 to 9 may earn stickers. Still no scores, timers or sound.
- Labs may show gentle movement before the first touch, in the main picture only.
- The five apps have one menu, set by the shared kit.

These stay: offline, no accounts, no tracking, English only, no voices, no medical advice, sources for every fact, and lab links used by the LMS.

**Not in this plan:** new syllabus topics and separate apps for each age.

## 11. What is still weak
- The missions are a first draft. I operated every lab, but have not yet reached every goal in it; some will turn out too easy, too hard or impossible, and a test must catch those.
- Making 182 labs react at once makes them livelier, not yet fun. Goals and pictures do that. 96 lessons still have no picture, even after pressing Run, and need one drawn.
- Slider ranges need care: some boxes allow 0 to 10 000 000. Each needs a sensible range, with typing kept for exact values.
- No learner has seen any of this. Stages 0, 2 and 3 are there to prove it wrong early.
