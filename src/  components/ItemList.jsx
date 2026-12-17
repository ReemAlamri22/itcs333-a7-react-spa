export default function ItemList({ items, onSelect }) {
  if (!items.length) return <p>No items yet.</p>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id ?? item.name}>
          <button type="button" onClick={() => onSelect(item)}>
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
