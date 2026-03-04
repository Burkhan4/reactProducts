function Navbar({ onHome }) {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 
          onClick={onHome}
          className="text-2xl font-bold cursor-pointer hover:text-blue-200 transition"
        >
          Linkedtech Store
        </h1>
        <button
          onClick={onHome}
          className="bg-white text-blue-600 px-5 py-2 rounded-lg font-medium hover:bg-blue-100 transition"
        >
          Bosh sahifa
        </button>
      </div>
    </nav>
  );
}

export default Navbar;