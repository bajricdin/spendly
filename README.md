# Spendly

Spendly is a mobile app that helps users track their income and expenses, organize transactions by category, and monitor their monthly spending. Users can set a monthly budget, view spending statistics, and manage their personal financial records in one place.

Built with React Native and Expo (SDK 58) for the Cross-Platform Development course at International Burch University.

## Run the project

```bash
npm install
npx expo start
```

Then scan the QR code with the Expo Go app on your phone.

## Screenshots

| Transactions (light) | Transactions (dark) | Statistics |
|---|---|---|
| ![Transactions in light mode](docs/home-light.png) | ![Transactions in dark mode](docs/home-dark.png) | ![Statistics tab](docs/stats.png) |

| Details | New transaction | Validation |
|---|---|---|
| ![Transaction details](docs/details.png) | ![New transaction form](docs/form.png) | ![Form with error messages](docs/form-errors.png) |

## Transaction form

| Field | Input | Keyboard | Rule |
|---|---|---|---|
| Title | text | default, sentences | required, not only spaces |
| Date | text `YYYY-MM-DD` | numbers and punctuation | a real date, not in the future |
| Amount | number | decimal pad | required, a number greater than 0 (`11,5` is accepted) |
| Type | choice: Income / Expense | – | one must be chosen |
| Category | choice: Food, Transport, Shopping, Education, Bills, Salary, Other | – | one must be chosen |
| Note | switch "Add a note" + text | default | optional |

## Features

- [x] List of transactions (mock data)
- [x] Consistent styling with a light and dark theme
- [x] Summary of income, expenses and balance
- [x] Layout for phones and tablets (1, 2 or 3 columns)
- [x] Transaction list with FlatList, loading, error and empty states
- [x] Pull to refresh
- [x] Filter by income or expenses
- [x] Delete a transaction with a long press
- [x] Transaction details screen (opened from the list)
- [x] About screen and a not-found screen
- [x] Tabs (Transactions and Statistics) and an Add modal
- [x] Spending by category and biggest expense
- [x] Add and edit transactions with validation
- [ ] Monthly budget and statistics
- [ ] Settings saved on the device (currency, budget)
- [ ] Receipt photo from the gallery and haptic feedback
- [ ] Login and data storage with Supabase
- [ ] Android APK build
