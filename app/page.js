
"use client";

import { useState, useEffect } from "react";
import Header from "../components/header";

export default function Home() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [friends, setFriends] = useState(["You", "Rahul", "Priya"]);
  const [newFriend, setNewFriend] = useState("");
  const [selectedFriends, setSelectedFriends] = useState(["You", "Rahul"]);
  const [activeTab, setActiveTab] = useState("Home");
  const [loaded, setLoaded] = useState(false);

  // Load saved data
  useEffect(() => {
    try {
      const savedExpenses = localStorage.getItem("splitmate-expenses");
      const savedFriends = localStorage.getItem("splitmate-friends");

      if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
      if (savedFriends) setFriends(JSON.parse(savedFriends));
    } catch (error) {
      console.error("Unable to load data:", error);
    }

    setLoaded(true);
  }, []);

  // Automatically save data
  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem("splitmate-expenses", JSON.stringify(expenses));
    localStorage.setItem("splitmate-friends", JSON.stringify(friends));
  }, [expenses, friends, loaded]);

  // Add new expense
  const addExpense = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid title and amount.");
      return;
    }

    if (selectedFriends.length === 0) {
      alert("Please select at least one friend.");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      splitBetween: [...selectedFriends],
      eachShare: Number(amount) / selectedFriends.length,
    };

    setExpenses((prev) => [newExpense, ...prev]);
    setTitle("");
    setAmount("");
  };

  // Delete expense
  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  // Add friend
  const addFriend = (e) => {
    e.preventDefault();

    const name = newFriend.trim();

    if (!name) return;

    if (friends.some((friend) => friend.toLowerCase() === name.toLowerCase())) {
      alert("Friend already exists!");
      return;
    }

    setFriends((prev) => [...prev, name]);
    setNewFriend("");
  };

  // Select or unselect friends
  const toggleFriend = (friend) => {
    setSelectedFriends((prev) =>
      prev.includes(friend)
        ? prev.filter((item) => item !== friend)
        : [...prev, friend]
    );
  };

  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  const yourShare = expenses.reduce((sum, expense) => {
    if (expense.splitBetween?.includes("You")) {
      return sum + Number(expense.eachShare || 0);
    }
    return sum;
  }, 0);

  const avatars = ["🧑🏻", "👩🏻", "🧑🏽", "👩🏽", "🧑🏼", "👩🏼"];

  return (
    <main className="min-h-screen bg-[#F5F7FC] px-4 py-6 text-slate-700 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-8">

        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Welcome section */}
        <section className="grid gap-6 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#DCEBFF] via-[#E9E8FF] to-[#F8E9F2] p-6 shadow-sm md:grid-cols-2 md:items-center md:p-10">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#7185AB]">
              YOUR LITTLE MONEY SPACE ✨
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#344765] sm:text-4xl">
              Hey there, Shruti! 🌸
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
              Sharing expenses should be simple. Keep track of your
              spending and enjoy every little moment with friends.
            </p>

            <button
              onClick={() =>
                document.getElementById("add-expense")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="mt-6 rounded-2xl bg-[#5876A5] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#45638F]"
            >
              + Add an expense
            </button>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-md">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85"
              alt="Coffee and cafe table"
              className="h-52 w-full object-cover md:h-64"
            />
          </div>
        </section>

        {/* Summary cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-400">Total expenses 💸</p>
            <h3 className="mt-3 text-3xl font-bold text-[#344765]">
              ₹{total.toFixed(2)}
            </h3>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-400">Your share 🌷</p>
            <h3 className="mt-3 text-3xl font-bold text-[#344765]">
              ₹{yourShare.toFixed(2)}
            </h3>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-400">Transactions 🧾</p>
            <h3 className="mt-3 text-3xl font-bold text-[#344765]">
              {expenses.length}
            </h3>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-400">Your people 🫶</p>
            <h3 className="mt-3 text-3xl font-bold text-[#344765]">
              {friends.length}
            </h3>
          </div>
        </section>

        {/* Friends section */}
        <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#344765]">
                Your people 🫶
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Your expense-sharing circle
              </p>
            </div>
            <span className="text-2xl">🌼</span>
          </div>

          <div className="mt-5 flex flex-wrap gap-5">
            {friends.map((friend, index) => (
              <div key={friend} className="flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E8EEFF] text-2xl">
                  {friend === "You" ? "🌸" : avatars[(index - 1) % avatars.length]}
                </div>
                <span className="text-sm font-medium text-[#526783]">
                  {friend}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Recent expenses */}
        <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#344765]">
                Recent expenses 🍰
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                A little look at your spending
              </p>
            </div>
            <span className="text-2xl">✨</span>
          </div>

          <div className="mt-5 space-y-3">
            {expenses.length === 0 ? (
              <p className="rounded-2xl bg-[#F5F7FC] p-5 text-sm text-slate-400">
                No expenses yet. Add your first one! 🌷
              </p>
            ) : (
              expenses.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F5F7FC] p-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-xl">
                      🍰
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-[#344765]">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-400">
                        Shared with {item.splitBetween?.length || 1} people
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <p className="font-bold text-[#344765]">
                      ₹{Number(item.amount).toFixed(2)}
                    </p>

                    <button
                      onClick={() => deleteExpense(item.id)}
                      className="rounded-xl bg-red-100 px-3 py-2 text-xs font-semibold text-red-500 hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Add expense form */}
        <section
          id="add-expense"
          className="grid gap-6 md:grid-cols-2"
        >
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-[#344765]">
              Add new expense 💰
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Enter details and split the bill
            </p>

            <form onSubmit={addExpense} className="mt-5 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Expense title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Dinner, Movie, Shopping"
                  className="w-full rounded-2xl border border-slate-200 bg-[#FAFBFF] px-4 py-3 outline-none focus:border-blue-300"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Amount (₹)
                </label>
                <input
                  type="number"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full rounded-2xl border border-slate-200 bg-[#FAFBFF] px-4 py-3 outline-none focus:border-blue-300"
                />
              </div>

              <div>
                <p className="mb-3 text-sm font-medium text-slate-600">
                  Split between
                </p>

                <div className="flex flex-wrap gap-2">
                  {friends.map((friend) => (
                    <button
                      type="button"
                      key={friend}
                      onClick={() => toggleFriend(friend)}
                      className={`rounded-xl px-4 py-2 text-sm font-medium ${
                        selectedFriends.includes(friend)
                          ? "bg-blue-100 text-blue-800"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {selectedFriends.includes(friend) ? "✓ " : ""}
                      {friend}
                    </button>
                  ))}
                </div>
              </div>

              {selectedFriends.length > 0 && amount && Number(amount) > 0 && (
                <p className="rounded-xl bg-blue-50 p-3 text-sm text-blue-700">
                  Each person pays ₹
                  {(Number(amount) / selectedFriends.length).toFixed(2)}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#5876A5] py-3 font-semibold text-white transition hover:bg-[#45638F]"
              >
                Add Expense ✨
              </button>
            </form>
          </div>

          {/* Manage friends */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-[#344765]">
              Manage friends 👭
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Add people to your sharing circle
            </p>

            <form onSubmit={addFriend} className="mt-5 flex gap-2">
              <input
                type="text"
                value={newFriend}
                onChange={(e) => setNewFriend(e.target.value)}
                placeholder="Friend's name"
                className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-[#FAFBFF] px-4 py-3 outline-none focus:border-blue-300"
              />

              <button
                type="submit"
                className="rounded-2xl bg-[#5876A5] px-5 py-3 font-semibold text-white hover:bg-[#45638F]"
              >
                Add
              </button>
            </form>

            <div className="mt-5 space-y-3">
              {friends.map((friend) => (
                <div
                  key={friend}
                  className="flex items-center justify-between rounded-2xl bg-[#F5F7FC] p-3"
                >
                  <span className="font-medium text-[#526783]">
                    {friend}
                  </span>

                  {friend !== "You" && (
                    <button
                      onClick={() => {
                        setFriends((prev) =>
                          prev.filter((name) => name !== friend)
                        );
                        setSelectedFriends((prev) =>
                          prev.filter((name) => name !== friend)
                        );
                      }}
                      className="text-xs font-semibold text-red-400 hover:text-red-600"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="pb-4 text-center text-sm text-slate-400">
          Made with care for your little money circle ✨
          <br />
          SplitMate © 2026
        </footer>

      </div>
    </main>
  );
}
