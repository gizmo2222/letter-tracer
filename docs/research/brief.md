# Research brief - Letter Tracer (2026-12-05)

Every worker reads this first. Started by a chained `/backlog work` session (row B9), so Nick was not
asked to add or strike comparables; the choices below are the session's.

## The product

A letter-tracing web app for children of about 3 to 6, used by a parent's or teacher's phone, tablet or
computer (finger, stylus or mouse). One HTML file, free, no ads, no accounts, no tracking, no server; live at
metacrystal.com/letter-tracer.html. Made by one person (Nick) for his own family first.

## Already built (do not "discover" these)

- All 26 letters, capitals and small letters, switchable; pick any letter from a grid or step with arrows.
- Lines mode: one stroke at a time in writing order and direction; a pulsing, numbered start dot and an
  arrow; a stroke counts only when traced from its start the right way; then the next stroke lights up.
- Blocks mode: a solid letter to colour in; done at about 80% covered.
- Accuracy: ink on and off the letter in different colours; a star and confetti need at least 70% of the
  ink on the letter, otherwise a gentle "Stay on the line!" and a fresh letter. Scribbling never wins.
- Star count, four colour themes (Night, Paper, Chalk, Candy), letter size - / +, Clear.
- Settings and stars kept in localStorage; rotation and resize keep the drawing; palm and second finger
  ignored; keyboard and screen-reader labels on controls.
- Not built: any sound or speech, numbers, words or names, lowercase/uppercase matching games, a parent
  or teacher view, progress history, handwriting-style choice (one ball-and-stick style), left-hand mode,
  difficulty levels, rewards beyond a star count.

## Already planned (docs/BACKLOG.md)

Watching a child play to tune how strict tracing is; a Content-Security-Policy; deploy hardening.
Nothing feature-level is planned yet - this research is meant to fill that.

## Questions Nick most needs answered

1. Sound: do children and parents expect letter names, phonics sounds or spoken praise? Is it a top
   complaint when missing, and what goes wrong when it is there (annoying voices, accents, no mute)?
2. What comes after A-Z that users ask for most: numbers, shapes, words, the child's name, cursive?
3. How strict should tracing be? Where do children get frustrated or bored, and what do OTs and
   teachers say about stroke order, letter formation and feedback on screens?
4. Do parents and teachers want a progress or parent view, and can it work with no accounts?
5. Handwriting styles: do users ask for D'Nealian, pre-cursive, UK or other national stroke orders?
6. What do users hate enough to leave (paywalls, ads, in-app purchases, data collection, too hard,
   too easy) - the do-not-build list.

## Comparables

- Direct: LetterSchool; Writing Wizard (L'Escapadou); iTrace; ABC Kids - Tracing & Phonics (RV
  AppStudios); Learning Without Tears' Wet-Dry-Try app; Dexteria Jr.
- Adjacent: Khan Academy Kids; Duolingo ABC; Endless Alphabet (Originator); Starfall and ABCya on the
  web; printable tracing worksheets.
- Classics: Handwriting Without Tears method; Montessori sandpaper letters; LeapFrog tracing toys.
- Dead: find them (abandoned or pulled tracing and kids' alphabet apps, and why).

## Plan

About 17 workers: 10 in round one (Sonnet), up to 4 in round two (Sonnet), 2 checkers and 1 writer
(Opus). Notes go in docs/research/<angle>.md in the format of references/researcher.md.
