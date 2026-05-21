export default function Filters({ setFilter, setSort }) {
  return (
    <div className="filters">
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="art">Art</option>
        <option value="gaming">Gaming</option>
        <option value="music">Music</option>
      </select>

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="low">Price Low</option>
        <option value="high">Price High</option>
      </select>
    </div>
  );
}