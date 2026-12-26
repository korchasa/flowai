---
date: 2026-03-12
status: done
implements: [FR-CART-REMOVE]
tags: [cart]
related_tasks: []
---

# Rework cart item removal [ANC:task:2026-03-old-cart-remove-rework]

## Goal

Removing an item from the cart no longer reloads the page.

## Overview

### Context

The remove button submitted a form and reloaded the whole cart.

### Current State

The handler updates the cart in place.

### Constraints

- No change to how items are added.

## Definition of Done

- [x] FR-CART-REMOVE: the item disappears without a page reload
  - Test: manual — reviewer
  - Evidence: checked in the browser

## Solution

Replace the form submit with a click handler that updates the cart state.
