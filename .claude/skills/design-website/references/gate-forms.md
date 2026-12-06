# Gate and decision forms

Read this while running `PROJECT.md`. The board's required order, and the form of every entry type. Append entries; never rewrite history. Dates are YYYY-MM-DD. Name the role or person, never "someone".

## The board's order

```
# <Project name>
One line: the core idea from the brief.

## Status
Phase: <current phase number and name>
Next: <the next gate or assignment, one line>

## Assignments
## Gates
## Decisions
## Locks
## Requests and handoffs
```

## Assignment

```
- [ ] <role> writes <path> from <skill>.
      Upstream: <paths>. Definition of done: <one checkable line>.
      Assigned: <date>.
```

Tick the box and append the handoff line (below) when the work lands. Work never starts without an assignment; an assignment without a tick is either in flight or stalled, say which in Status.

## Gate

```
### Gate <N>: <phase name>, <date>
Evidence: <path on disk>.
Result: passed / returned with a note.
Note (only when returned): the one biggest thing to fix.
Approval: owner approved on <date> / not required.
```

A gate without an evidence path does not exist. A phase is current until its gate is recorded, whatever the work's state.

## Decision

```
### Decision: <one line what>, <date>
Context: <the disagreement or the choice, two lines max>.
Options heard: <role> argued <A>; <role> argued <B>.
Chosen: <A or B>.
Reason: <from the brief, quoted where possible>.
```

Decisions are decided from the brief, not from seniority or volume. The loser's argument stays on the record; it is what makes the reason checkable later.

## Lock

```
- Lock: <file or section>. Holder: <role>. Since: <date>. Released: <date or open>.
```

Record before shared territory (`site/`, `04-design-system/DESIGN.md`, `components.md`) is touched by a second role. Release at handoff. Two roles editing one file without a lock is the failure the studio does not forgive.

## Request and handoff

```
- Request to owner, <date>: <what is needed, and what it unblocks>.
- Handoff, <date>: <role> -> <role>. <path> is ready; upstream files to read: <paths>.
```

## The resume protocol

When a session (or an engine) changes mid-project:

1. Read `PROJECT.md` top to bottom. Do not trust memory, chat history or a summary over the board.
2. Check the files the board names exist on disk at their paths. A missing file behind a passed gate is a defect: reopen the gate, say so in Status.
3. The first unticked assignment or unrecorded gate is the resume point. Announce it in Status, then work it.
4. Never restart a phase whose gate is recorded; never regenerate a deliverable that exists on disk and passes its gate's evidence.
5. If the board is stale relative to the disk (work landed that no assignment covers), record the work as an untimed entry with its evidence, then continue.
