# Expense analyser

Run these commands inside the submission folder. Tested with Node.js v24.19.0.

```sh
npm ci
node Warmup.js
node analyser.js
```

## What did the warm-up print, and why?

I predicted four lines, and the output matched: `undefined` (the hoisted `var a` starts as `undefined`), `99 1` (the alias shares the original array, while the spread copy keeps its first value), `3` (the third call increments the same counter), and `true false` (loose equality converts the string to a number, while strict equality checks types). In Part B, the first line still printed, then reading `b` before its `let` declaration raised `ReferenceError: Cannot access 'b' before initialization` because the binding was in its temporal dead zone.

## Why did the loop finish before the callback?

Node handed the filesystem work to libuv's worker pool, which used the operating system to read the file while JavaScript continued into the loop. The event loop could run the callback only after the current JavaScript finished, so `Loop finished` printed before `Async read finished`.

## How does the tracker remember spending?

The returned function closes over the `spent` variable created by its call to `createBudgetTracker`. Each call to that tracker updates the same variable, so after spends of 300, 500 and 400, it remembers a total of 1200.

## What do the caret and the lockfile do?

The range `^4.18.1` allows compatible lodash releases from 4.18.1 up to but excluding 5.0.0. npm creates `package-lock.json` to record the resolved dependency tree and integrity hashes so `npm ci` can reproduce the installation.
