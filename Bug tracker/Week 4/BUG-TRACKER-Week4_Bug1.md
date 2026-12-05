# Week 4 — Bug Tracker (SauceDemo)

> **How to use this file:** keep the **Bug Log** table below up to date as a quick index,
> then add one filled-in **Bug Report** (copy the template at the bottom) per bug.
> A good report lets a developer reproduce the bug without asking you anything.

---

## Bug Log

| Bug ID | Date | Title | Test user | Severity | Priority | Status |
|--------|------|-------|-----------|----------|----------|--------|
| BUG-001 | 2026-11-11 | Sort dropdown selections do not register -- product order never changes (problem_user) | problem_user | Major | Medium | Open |

---

## BUG-001 — _sort dropdown-not-registering_

**Title:** Sort dropdown selections do not register -- product order never changes (problem_user)

| | |
|---|---|
| **Bug ID** | BUG-001 |
| **Reported by** | Eva Osorio |
| **Date** | 2026-11-11 |
| **Status** | Open |
| **Severity** | Major |
| **Priority** | Medium  |

### Environment
- **URL:** https://www.saucedemo.com
- **Browser / version:** Microsoft Edge Version 155.0.4283.62 
- **OS:** Windows 11 Home
- **Build / branch:** production site (saucedemo.com)
- **Test user:** problem_user

### Preconditions
1. Logged in as problem_user.
2. The Products page is displayed.

### Steps to Reproduce
1. Note the current product order.
2. Open the sort dropdown (top-right).
3. Select "Name (Z to A)".
4. Repeat step 3 for each remaining option: Price (low to high), Price (high to low).

### Expected Result
1. The sort dropdown box changes to "Name (Z to A)" and the products as Test.allTheThings() T-shirt (Red) ($15.99) first and Sauce Labs Backpack ($29.99) last.  
2. The sort dropdown box changes for each remaining option: Price (low to high) - Sauce Labs Onesie ($7.99) first and Sauce Labs Fleece Jacket ($49.99) last, Price (high to low) - Sauce Labs Fleece Jacket ($49.99) first and Sauce Labs Onesie ($7.99) last.

### Actual Result
1. The sort dropdown box does not change to "Name (Z to A)" and the products remain displaying in the default order, Name (A to Z).
2. The sort dropdown box does not change with each remaining option: Price (low to high), Price (high to low) and the products remain displaying in the default order.

### Severity & Priority Rationale
- **Severity:** Major - The sort dropdown feature is non-functional and is only availble to its default setting for this user. The entire functionality of the feature is broken.
- **Priority:** Medium - The sorting feature is a convenience but not a blocker. It does not hinder the customers from manually scrolling and purchasing items on the website. This should be scheduled for a fix after other more critical work.

### Evidence
- Screenshot: Bug 001_01.png
- Playwright trace: BUG-001-sort-trace.zip
  Open with: npx playwright show-trace "BUG-001-sort-trace.zip"  (run from the Bug tracker\Week 4 folder)
- Automated test: tests/sorting-bug.spec.ts — asserts correct Z→A order; fails on the production site (Expected "Test.allTheThings() T-Shirt (Red)", Received "Sauce Labs Backpack").
- Console / network errors: none observed.

### Root-Cause Hypothesis _(optional — your edge)_
The sort dropdown feature allows the selection of a different sorting option from default but the re-sorting of products does not occur. 
---

<!-- Copy from "## BUG-00X" down to the next divider for each new bug, and add a row to the Bug Log above. -->
