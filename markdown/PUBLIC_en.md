# 🏁 Lab Showcase: Race Conditions (The Heist)

Welcome to "The Vault" system. This system uses Go and PostgreSQL, technologies known for their speed and robustness. However, can speed work against them?

## 🎯 Your Mission

You have **$100** in your account. Each gift card costs **$10**.

1. **Normal Use:** If you click "Buy Card" slowly, you can buy exactly 10 cards until you reach $0.
2. **The Heist:** Use the **TURBO ATTACK** button.
   * This button sends 15 buy requests at the same time (concurrently).
   * The server checks if you have a balance for EACH one of them.
   * Due to a "Time-of-Check to Time-of-Use" (TOCTOU) flaw, all checks pass before any money is deducted.

**Expected Result:** You will end up buying 15 cards ($150 value) with only $100, leaving the bank bankrupt (or the account in negative if the data type allows it).

---

## 🚀 Premium Guide: Hexagonal Architecture and Locking

In the **Premium Guide**, we refactor this spaghetti code into a clean and safe **Hexagonal Architecture (Ports & Adapters)**. You will learn:

1. **DB Transactions:** How to use `Tx` in Go to ensure atomicity.
2. **Row Locking:** The difference between `SELECT` and `SELECT ... FOR UPDATE` in PostgreSQL to lock rows and prevent dirty reads during the transaction.
3. **Clean Architecture:** Decoupling your business logic (Use Cases) from the database and the web framework.

> *"Concurrency is hard. Making it safe is an art."*

👉 **[See Secure Code with Mutex and Transactions]**
