
"use client";

import { useState, useEffect } from "react";
import Header from "../components/header";

const categories = [
  "Food & Drinks",
  "Shopping",
  "Travel",
  "Entertainment",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400";

const cardClass =
  "rounded-2xl border border-slate-100 bg-white p-5 shadow-sm";

const buttonClass =
  "rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700";

function ExpenseForm({
  title,
  setTitle,
  amount,
  setAmount,
  friends,
  selectedFriends,
  toggleFriend,
  addExpense,
  category,
  setCategory,
  editingExpenseId,
  cancelEdit,
}) {
  return (
    <div className={cardClass}>
      <h2 className="mb-4 text-xl font-bold text-slate-700">
        {editingExpenseId ? "Edit Expense ✏️" : "Add New Expense"}
      </h2>

      <div className="space-y-4">
        <input
          className={inputClass}
          placeholder="Expense name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className={inputClass}
          type="number"
          min="0"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          className={inputClass}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <div>
          <p className="mb-2 text-sm font-semibold text-slate-600">
            Split between:
          </p>

          <div className="flex flex-wrap gap-2">
            {friends.map((friend) => (
              <button
                type="button"
                key={friend}
                onClick={() => toggleFriend(friend)}
                className={`rounded-full px-4 py-2 text-sm ${
                  selectedFriends.includes(friend)
                    ? "bg-blue-100 text-blue-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {friend}
              </button>
            ))}
          </div>
        </div>

        <button onClick={addExpense} className={buttonClass}>
          {editingExpenseId ? "Update Expense" : "+ Add Expense"}
        </button>

        {editingExpenseId && (
          <button
            onClick={cancelEdit}
            className="w-full rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-600"
          >
            Cancel Editing
          </button>
        )}
      </div>
    </div>
  );
}

function FriendsManager({
  friends,
  newFriend,
  setNewFriend,
  addFriend,
  removeFriend,
}) {
  return (
    <div className={cardClass}>
      <h2 className="mb-4 text-xl font-bold text-slate-700">
        Your Friends
      </h2>

      <div className="mb-5 flex gap-2">
        <input
          className={inputClass}
          placeholder="Enter friend's name"
          value={newFriend}
          onChange={(e) => setNewFriend(e.target.value)}
        />

        <button onClick={addFriend} className={buttonClass}>
          Add
        </button>
      </div>

      <div className="space-y-3">
        {friends.map((friend) => (
          <div
            key={friend}
            className="flex items-center justify-between rounded-xl bg-slate-50 p-3"
          >
            <span className="font-medium text-slate-700">
              🫶 {friend}
            </span>

            {friend !== "You" && (
              <button
                onClick={() => removeFriend(friend)}
                className="text-sm text-red-500"
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ExpenseList({
  expenses,
  deleteExpense,
  editExpense,
}) {
  if (expenses.length === 0) {
    return (
      <div className={cardClass}>
        <p className="text-center text-slate-400">
          No expenses found. Add your first expense!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
        >
          <div>
            <p className="font-semibold text-slate-700">
              {item.title}
            </p>

            <p className="mt-1 text-xs text-blue-500">
              {item.category || "Other"}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Split between: {item.splitBetween.join(", ")}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Each share: ₹{item.eachShare.toFixed(2)}
            </p>
          </div>

          <div className="text-right">
            <p className="font-bold text-slate-700">
              ₹{item.amount.toFixed(2)}
            </p>

            <div className="mt-2 flex gap-3">
              <button
                onClick={() => editExpense(item)}
                className="text-xs font-semibold text-blue-600"
              >
                Edit
              </button>

              <button
                onClick={() => deleteExpense(item.id)}
                className="text-xs text-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [expenses, setExpenses] = useState([]);
  const [friends, setFriends] = useState(["You", "Rahul", "Priya"]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [newFriend, setNewFriend] = useState("");

  const [category, setCategory] = useState("Food & Drinks");
  const [filterCategory, setFilterCategory] = useState("All");

  const [selectedFriends, setSelectedFriends] = useState([
    "You",
    "Rahul",
  ]);

  const [activeTab, setActiveTab] = useState("Home");
  const [editingExpenseId, setEditingExpenseId] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedExpenses = localStorage.getItem("splitmate-expenses");
      const savedFriends = localStorage.getItem("splitmate-friends");

      if (savedExpenses) {
        setExpenses(JSON.parse(savedExpenses));
      }

      if (savedFriends) {
        setFriends(JSON.parse(savedFriends));
      }
    } catch (error) {
      console.error("Could not load saved data:", error);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "splitmate-expenses",
        JSON.stringify(expenses)
      );

      localStorage.setItem(
        "splitmate-friends",
        JSON.stringify(friends)
      );
    }
  }, [expenses, friends, loaded]);

  function toggleFriend(friend) {
    setSelectedFriends((previous) =>
      previous.includes(friend)
        ? previous.filter((item) => item !== friend)
        : [...previous, friend]
    );
  }

  function resetExpenseForm() {
    setTitle("");
    setAmount("");
    setCategory("Food & Drinks");
    setSelectedFriends(["You", "Rahul"]);
    setEditingExpenseId(null);
  }

  function addExpense() {
    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid expense name and amount.");
      return;
    }

    if (selectedFriends.length === 0) {
      alert("Please select at least one friend.");
      return;
    }

    const expenseData = {
      title: title.trim(),
      amount: Number(amount),
      category,
      splitBetween: [...selectedFriends],
      eachShare: Number(amount) / selectedFriends.length,
    };

    if (editingExpenseId !== null) {
      setExpenses((previous) =>
        previous.map((item) =>
          item.id === editingExpenseId
            ? { ...item, ...expenseData }
            : item
        )
      );

      alert("Expense updated successfully!");
    } else {
      const newExpense = {
        id: Date.now(),
        ...expenseData,
      };

      setExpenses((previous) => [newExpense, ...previous]);
    }

    resetExpenseForm();
  }

  function editExpense(item) {
    setEditingExpenseId(item.id);
    setTitle(item.title);
    setAmount(String(item.amount));
    setCategory(item.category || "Other");
    setSelectedFriends([...item.splitBetween]);
    setActiveTab("Expenses");
  }

  function cancelEdit() {
    resetExpenseForm();
  }

  function deleteExpense(id) {
    setExpenses((previous) =>
      previous.filter((item) => item.id !== id)
    );

    if (editingExpenseId === id) {
      resetExpenseForm();
    }
  }

  function addFriend() {
    const name = newFriend.trim();

    if (!name) {
      alert("Please enter a friend's name.");
      return;
    }

    if (
      friends.some(
        (friend) => friend.toLowerCase() === name.toLowerCase()
      )
    ) {
      alert("This friend already exists.");
      return;
    }

    setFriends((previous) => [...previous, name]);
    setNewFriend("");
  }

  function removeFriend(friend) {
    if (friend === "You") return;

    setFriends((previous) =>
      previous.filter((item) => item !== friend)
    );

    setSelectedFriends((previous) =>
      previous.filter((item) => item !== friend)
    );
  }

  const total = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const yourShare = expenses.reduce((sum, item) => {
    return item.splitBetween.includes("You")
      ? sum + item.eachShare
      : sum;
  }, 0);

  const average =
    expenses.length > 0 ? total / expenses.length : 0;

  const filteredExpenses =
    filterCategory === "All"
      ? expenses
      : expenses.filter(
          (item) =>
            (item.category || "Other") === filterCategory
        );

  return (
    <main className="min-h-screen bg-[#f5f8ff] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {activeTab === "Home" && (
          <section className="space-y-6">
            <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 p-7 sm:p-10">
              <p className="text-sm font-medium text-blue-700">
                Welcome to SplitMate ✿
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-700 sm:text-4xl">
                Hey there, Shruti! 🌸
              </h2>

              <p className="mt-3 max-w-lg text-slate-600">
                Manage shared expenses, split bills and keep
                everything simple with your friends.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className={cardClass}>
                <p className="text-sm text-slate-400">
                  Total Expenses
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-700">
                  ₹{total.toFixed(2)}
                </h3>
              </div>

              <div className={cardClass}>
                <p className="text-sm text-slate-400">
                  Your Share
                </p>
                <h3 className="mt-2 text-2xl font-bold text-blue-600">
                  ₹{yourShare.toFixed(2)}
                </h3>
              </div>

              <div className={cardClass}>
                <p className="text-sm text-slate-400">
                  Total Friends
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-700">
                  {friends.length}
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-700">
                  Recent Expenses
                </h2>

                <button
                  onClick={() => setActiveTab("Expenses")}
                  className="text-sm font-semibold text-blue-600"
                >
                  View all →
                </button>
              </div>

              <ExpenseList
                expenses={expenses.slice(0, 4)}
                deleteExpense={deleteExpense}
                editExpense={editExpense}
              />
            </div>
          </section>
        )}

        {activeTab === "Expenses" && (
          <section className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-700">
                Expenses 🧾
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Add and manage your shared expenses.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <ExpenseForm
                title={title}
                setTitle={setTitle}
                amount={amount}
                setAmount={setAmount}
                friends={friends}
                selectedFriends={selectedFriends}
                toggleFriend={toggleFriend}
                addExpense={addExpense}
                category={category}
                setCategory={setCategory}
                editingExpenseId={editingExpenseId}
                cancelEdit={cancelEdit}
              />

              <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-xl font-bold text-slate-700">
                    All Transactions
                  </h2>

                  <select
                    value={filterCategory}
                    onChange={(e) =>
                      setFilterCategory(e.target.value)
                    }
                    className={`${inputClass} sm:max-w-48`}
                  >
                    <option value="All">All Categories</option>

                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <ExpenseList
                  expenses={filteredExpenses}
                  deleteExpense={deleteExpense}
                  editExpense={editExpense}
                />
              </div>
            </div>
          </section>
        )}

        {activeTab === "Friends" && (
          <section className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-slate-700">
                Friends 🫶
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Manage the people you share expenses with.
              </p>
            </div>

            <FriendsManager
              friends={friends}
              newFriend={newFriend}
              setNewFriend={setNewFriend}
              addFriend={addFriend}
              removeFriend={removeFriend}
            />
          </section>
        )}

        {activeTab === "Insights" && (
          <section className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-700">
                Spending Insights 📊
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                A quick overview of your expenses.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className={cardClass}>
                <p className="text-sm text-slate-400">
                  Total Spent
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-700">
                  ₹{total.toFixed(2)}
                </h3>
              </div>

              <div className={cardClass}>
                <p className="text-sm text-slate-400">
                  Your Share
                </p>
                <h3 className="mt-2 text-2xl font-bold text-blue-600">
                  ₹{yourShare.toFixed(2)}
                </h3>
              </div>

              <div className={cardClass}>
                <p className="text-sm text-slate-400">
                  Average Expense
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-700">
                  ₹{average.toFixed(2)}
                </h3>
              </div>
            </div>


<div className={cardClass}>
  <h3 className="mb-5 text-xl font-bold text-slate-700">
    Friend-wise Split Details 🫶
  </h3>

  <div className="space-y-4">
    {friends.map((friend) => {
      const friendShare = expenses
        .filter((expense) =>
          expense.splitBetween.includes(friend)
        )
        .reduce(
          (sum, expense) => sum + expense.eachShare,
          0
        );

      return (
        <div
          key={friend}
          className="flex items-center justify-between rounded-xl bg-blue-50 p-4"
        >
          <div>
            <p className="font-semibold text-slate-700">
              {friend}
            </p>
            <p className="text-xs text-slate-400">
              Total shared expense
            </p>
          </div>

          <p className="font-bold text-blue-700">
            ₹{friendShare.toFixed(2)}
          </p>
        </div>
      );
    })}
  </div>
</div>


            <div className={cardClass}>
              <h3 className="mb-5 text-xl font-bold text-slate-700">
                Category Breakdown
              </h3>

              <div className="space-y-5">
                {categories.map((item) => {
                  const categoryTotal = expenses
                    .filter(
                      (expense) =>
                        (expense.category || "Other") === item
                    )
                    .reduce(
                      (sum, expense) => sum + expense.amount,
                      0
                    );

                  const percentage =
                    total > 0
                      ? (categoryTotal / total) * 100
                      : 0;

                  return (
                    <div key={item}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium text-slate-600">
                          {item}
                        </span>
                        <span className="text-slate-500">
                          ₹{categoryTotal.toFixed(2)}
                        </span>
                      </div>

                      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-blue-400"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
