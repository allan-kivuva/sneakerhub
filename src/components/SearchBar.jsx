function SearchBar({ search, setSearch }) {
  return (
    <form className="flex gap-3">
      
      <input
        type="text"
        placeholder="Search sneakers..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none"
      />

      <button
        type="submit"
        className="bg-black text-white px-6 rounded-lg"
      >
        Search
      </button>
    </form>
  )
}

export default SearchBar