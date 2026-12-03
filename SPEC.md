# WealthNest

**One-line pitch:** Helps Yuva track money received from home and daily expenses, see her balance, and predict month-end savings.

## 1. The person and the problem

**Person:** Yuva, our roommate in the hostel who receives 7500 from home each month.

**Pain:** Loses track of spending almost every week because she manages money mentally. She ran out of money before month end after spending too much in one week.

## 2. When and where they use it

In her hostel room on her phone after spending money.

## 3. Features (most important first)

1. Money Tracker: Record money received and expenses with amount, date and reason.
2. Balance Dashboard: Show total received, total spent, current balance, maximum and minimum expense.
3. Savings Predictor: Estimate month-end balance and possible savings based on spending patterns, and check against a savings goal.

## 4. The story of use

1. Yuva is in her hostel room after spending money.
2. She opens the app and checks her current balance.
3. She looks at where she spent her money and records any new expense or money received.
4. She checks her estimated month-end balance and possible savings to plan her spending.

## 5. What the app remembers

All saved money received entries, expenses and balances stay the same when Yuva closes the app and opens it tomorrow.

Sample data:
- Money received: 7500 from home.
- Daily expenses (around 120 per day): 80 for Food, 70 for Travel, 40 for Stationery.

## 6. Checks

**Check 1: Balance after adding income and expenses**
- Start: Empty app. Add 7500 received for "Money from home".
- Do: Add 3 expenses: 80 for "Food", 70 for "Travel", and 40 for "Stationery".
- See: Total Received shows 7500, Total Spent shows 190, and Current Balance shows 7310.

**Check 2: Maximum and minimum expense**
- Start: Empty app. Add expenses 80 for "Food" and 70 for "Travel".
- Do: Add an expense of 40 for "Stationery".
- See: Maximum Expense shows 80 ("Food") and Minimum Expense shows 40 ("Stationery").

**Check 3: Month-end savings prediction**
- Start: Empty app. In a 30-day month on day 15, add 7500 received on day 1 and 3000 spent so far (200 per day).
- Do: Set a savings goal of 2000.
- See: Estimated Month-End Balance shows 1500, Possible Savings shows 1500, and the goal message says she is 500 short of 2000.

**Check 4: Zero amount shows a message**
- Start: Empty app.
- Do: Enter 0 for amount, keep today's date, type "Food" for reason, and tap Save.
- See: The app does not add the entry and shows the message "No amount present".

## 7. Edge cases

- If the amount or reason box is empty when saving, show a warning and do not save the blank entry.
- If the amount is 0, show "No amount present" and do not save the entry.
- If letters are typed where the amount number goes, show an error and ask to enter a number.
- If 100 items are added, proceed normally and keep all items saved.

## 8. Look and feel

clean, calm, green

## 9. Not doing

- Does not show weather.
- Does not answer random questions.
- Does not do any real money or bank transactions.

## 10. Later

- None yet.
