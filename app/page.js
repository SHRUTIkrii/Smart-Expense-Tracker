
"use client";

import { useState } from "react";
import Header from "../components/header";

export default function Home() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  function addExpense(e) {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      return;
    }

    const newExpense = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
    };

    setExpenses([newExpense, ...expenses]);
    setTitle("");
    setAmount("");
  }

  const total = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  return (
    <main className="min-h-screen bg-slate-100">
      <Header />

      <div className="mx-auto max-w-6xl p-6">

        <h1 className="mb-6 text-3xl font-bold">
          Dashboard
        </h1>

        <div className="mb-8 grid gap-5 sm:grid-cols-2">

          <div className="rounded-2xl bg-indigo-600 p-6 text-white">
            <p>Total Expenses</p>
            <h2 className="mt-2 text-3xl font-bold">
              ₹{total.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow">
            <p className="text-gray-500">Total Transactions</p>
            <h2 className="mt-2 text-3xl font-bold">
              {expenses.length}
            </h2>
          </div>

        </div>

        <div className="grid gap-6 md:grid-cols-2">

          <form
            onSubmit={addExpense}
            className="rounded-2xl bg-white p-6 shadow"
          >
            <h2 className="mb-5 text-xl font-bold">
              Add New Expense
            </h2>

            <input
              type="text"
              placeholder="Expense Name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mb-4 w-full rounded-lg border p-3"
              required
            />

            <input
              type="number"
              placeholder="Amount (₹)"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mb-4 w-full rounded-lg border p-3"
              required
            />

            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 p-3 text-white hover:bg-indigo-700"
            >
              + Add Expense
            </button>
          </form>

          <div className="rounded-2xl bg-white p-6 shadow">
            <h2 className="mb-5 text-xl font-bold">
              Recent Transactions
            </h2>

            {expenses.length === 0 ? (
              <p className="text-gray-400">
                No expenses added yet.
              </p>
            ) : (
              <div className="space-y-3">
                {expenses.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between rounded-lg border p-3"
                  >
                    <span>{item.title}</span>
                    <strong>₹{item.amount.toFixed(2)}</strong>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </main>
  );
}
