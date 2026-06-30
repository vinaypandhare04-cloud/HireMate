function SearchBar() {
  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-xl shadow-lg p-6 flex gap-4">

          <input
            type="text"
            placeholder="Search jobs, skills or freelancers..."
            className="flex-1 border rounded-lg px-4 py-3 outline-none"
          />

          <button className="bg-blue-600 text-white px-8 rounded-lg hover:bg-blue-700">
            Search
          </button>

        </div>
      </div>
    </section>
  );
}

export default SearchBar;