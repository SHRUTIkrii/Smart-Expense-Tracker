
"use client";

const navItems = [
  { name: "Home", icon: "⌂" },
  { name: "Expenses", icon: "🧾" },
  { name: "Friends", icon: "🫶" },
  { name: "Insights", icon: "📊" },
];

export default function Header({ activeTab = "Home", setActiveTab }) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-700">
          splitmate<span className="text-pink-400"> ✿</span>
        </h1>
        <p className="text-sm text-slate-400">
          Make sharing simple.
        </p>
      </div>

      <nav className="flex w-fit items-center gap-1 rounded-2xl border border-slate-100 bg-white p-2 shadow-sm">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveTab?.(item.name)}
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition ${
              activeTab === item.name
                ? "bg-blue-100 text-blue-800 shadow-sm"
                : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </nav>
    </header>
  );
}
