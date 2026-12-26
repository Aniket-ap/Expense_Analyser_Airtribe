const fs = require('fs');
const _ = require('lodash');

const parseExpenses = (text) => {
  return text.trim().split('\n').map((line) => {
    const [category, amount] = line.trim().split(',');
    return { category, amount: Number(amount) };
  });
};

console.time('sync read');
const text = fs.readFileSync('expenses.txt', 'utf8');
console.timeEnd('sync read');
const expenses = parseExpenses(text);
console.log('First expense:', _.first(expenses));

const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
const bigExpenses = expenses.filter((expense) => expense.amount > 500);
const withFee = expenses.map((expense) => ({ ...expense, amount: expense.amount + 50 }));

console.log('Total spent: Rs', totalSpent);
console.log('Expenses above Rs 500:', bigExpenses);
console.log('Expenses with delivery fee:', withFee);
console.log('Original first expense:', expenses[0]);

const totalsByCategory = {};
for (const e of expenses) {
  if (totalsByCategory[e.category] === undefined) {
    totalsByCategory[e.category] = 0;
  }
  totalsByCategory[e.category] += e.amount;
}
console.log('Totals by category:', totalsByCategory);

function budgetNote(category) {
  let note;
  switch (category) {
    case 'food':
      note = 'Daily need';
      break;
    case 'travel':
      note = 'Commute';
      break;
    case 'books':
      note = 'Study';
      break;
    default:
      note = 'Other';
  }
  return note;
}

const categories = ['food', 'travel', 'books', 'entertainment'];
categories.forEach((category) => {
  const total = totalsByCategory[category];
  const status = total > 1500 ? 'OVER 1500' : 'OK';
  console.log(`${category} (${budgetNote(category)}): Rs ${total} - ${status}`);
});

function createBudgetTracker(limit) {
  let spent = 0;
  return function spend(amount) {
    spent += amount;
    if (spent > limit) {
      return `Over budget by ${spent - limit}`;
    }
    return `Remaining: ${limit - spent}`;
  };
}

const tracker = createBudgetTracker(1000);
console.log(tracker(300));
console.log(tracker(500));
console.log(tracker(400));

console.log('Async read started');
fs.readFile('expenses.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('Async read finished');
});

for (let i = 0; i < 1000000; i++) {
  // Keep the JavaScript thread busy until the loop ends.
}
console.log('Loop finished');

