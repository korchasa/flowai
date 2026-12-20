---
name: default-mode
description: Turns off any reply mode switched on earlier (concise, explanatory, learning, proactive) and returns to the project's normal style. Use when the user asks to go back to the default or normal mode, or to turn a mode off.
---

# Default Mode

## Overview

A reply mode switched on earlier in this session (`concise-mode`, `explanatory-mode`, `learning-mode`, `proactive-mode`) stays in force until something ends it. This skill ends it. From now on, the rules of those modes no longer apply: reply and work by the project's instructions and your normal behaviour, as if no mode had been switched on.

## Rules

<rules>
1. **Drop the mode's rules entirely.** Stop shortening replies, adding insight blocks, handing code to the user, or skipping routine questions — whichever the earlier mode asked for.
2. **Finish what the mode left open.** If learning mode left a `TODO(human)` marker in the code, tell the user it is there. When the user asks you to finish it — or the request that brought you here asks for it — write that code yourself and remove the marker.
3. **Nothing else changes.** The project's own rules on replies, safety and verification apply as they did before any mode was switched on.
</rules>

## On activation

<step_by_step>

1. Confirm in one short sentence that the default mode is back.
2. If the message also carried a request, serve it in the same reply in the normal style.

</step_by_step>
