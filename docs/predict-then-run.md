# Predict, then run

**Function I picked:** `availabilityOf(stock)` in `CatalogViewModel.js`, my one computed field. It turns a stock number into a badge: `Sold out` (0 or less), `Only N left` (1 to 4) or `In stock` (5 or more). It checks the rules from top to bottom and stops at the first one that fits.

**How I ran it:** with the site open at `http://localhost:3000`, I opened DevTools > Console and typed:

```js
const vm = await import("./CatalogViewModel.js");
vm.availabilityOf(4);
```

## 1. My predictions (written BEFORE running anything)

| # | Input | What I predict it returns | Why |
| --- | --- | --- | --- |
| 1 | `availabilityOf(4)` | `{kind: 'low', label: 'Only 4 left'}` | 4 is the edge. 4 <= 0 is false, but 4 <= 4 is true, because the rule uses `<=` (less than OR equal). |
| 2 | `availabilityOf(-1)` | `{kind: 'sold-out', label: 'Sold out'}` | -1 <= 0 is true, so the first rule catches it. Anything at or below zero is sold out. |
| 3 | `availabilityOf("3")` | `{kind: 'low', label: 'Only 3 left'}` | "3" is text, not a number. When JavaScript compares text with `<=`, it turns "3" into the number 3. 3 <= 0 is false, 3 <= 4 is true. |

## 2. The real output (pasted from the Console)

| # | Input | Real output |
| --- | --- | --- |
| 1 | `availabilityOf(4)` | `{kind: 'low', label: 'Only 4 left'}` |
| 2 | `availabilityOf(-1)` | `{kind: 'sold-out', label: 'Sold out'}` |
| 3 | `availabilityOf("3")` | `{kind: 'low', label: 'Only 3 left'}` |

Screenshot of the Console run: [predict-console.png](predict-console.png)

## 3. Mismatches, explained

No mismatches. Row 3 was the risky one: I expected text might break the comparison, but JavaScript converts "3" to the number 3 when it uses `<=`, so it behaved like `availabilityOf(3)`.
