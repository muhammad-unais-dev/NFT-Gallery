export default function SearchBar({ setSearch }) {
  return (
    <input
      className="search"
      placeholder="Search NFTs..."
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}