
export default function Header() {
  return (
    <header className="flex items-center justify-between bg-white px-8 py-5 shadow-sm">
      <h1 className="text-2xl font-bold text-indigo-600">
        SplitMate
      </h1>

      <nav className="flex gap-6 text-gray-600">
        <a href="/">Home</a>
        <a href="#expenses">Expenses</a>
        <a href="#friends">Friends</a>
      </nav>
    </header>
  );
}
