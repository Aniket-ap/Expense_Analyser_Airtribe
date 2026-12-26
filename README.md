# Expense analyser

Run these commands from the project folder.

```sh
npm ci
node Warmup.js
node analyser.js
```

### What did the warm-up print?

The four lines matched my prediction. The first line was `undefined` because JavaScript already knew about `var a` when it reached the log, but hadn't assigned it 5 yet.

```text
undefined
99 1
3
true false
```

In Part B, printing `b` before `let b = 10` caused a `ReferenceError` because `b` had no value I could read yet.

### Why did the loop finish first?

Node used a background worker to read the file while JavaScript ran the loop. The callback had to wait until the loop and its log were done, so `Async read finished` came last.

### How does the tracker remember each spend?

The function that `createBudgetTracker` returns can still use its own `spent` variable. That's a closure, so when I add Rs 500 after Rs 300, the tracker remembers I've spent Rs 800.

### What do the caret and lockfile mean?

With `^4.18.1`, npm can install lodash 4.18.1 or a newer 4.x release. The lockfile records the exact versions used, so anyone running `npm ci` gets the same ones.
