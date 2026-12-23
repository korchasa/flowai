---
date: "2026-12-22"
status: to do
tags: [test-fixture]
related_tasks: []
---

# Add a capitalize helper

## Action Points

1. [x] Export `capitalize` from `strings.ts`, covered by tests in `strings_test.ts` — 2026-12-22, `deno test -A strings_test.ts` passed

## Goal

Page titles are shown with a leading capital letter. One shared helper replaces the ad-hoc code in three templates.

## Overview

### Context

The templates upper-case the first letter each in its own way, and one of them breaks on an empty title.

### Current State

There is no `strings.ts` yet.

### Constraints

- Deno + TypeScript strict.
- No external dependencies.

## Definition of Done

- [ ] `strings.ts` exports `capitalize`, which upper-cases the first letter of a string and leaves the rest untouched.
  - Test: `strings_test.ts::capitalize: uppercases the first letter`
  - Evidence: `deno test -A strings_test.ts`
- [ ] `capitalize("")` returns `""`.
  - Test: `strings_test.ts::capitalize: returns the empty string unchanged`
  - Evidence: `deno test -A strings_test.ts`

## Solution

1. Add `strings.ts` with `capitalize` and `strings_test.ts` with its tests.
2. Run `deno task check`.
