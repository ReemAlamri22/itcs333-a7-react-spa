import { useEffect, useState, useCallback } from "react";

function ItemList({ items, onSelect }) {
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

function ItemDetail({ item, onBack }) {
  const { id, name, ...rest } = item;
  return (
    <section aria-label="Item details">
      <button type="button" onClick={onBack}>Back</button>
      <h2>{name}</h2>
      {Object.entries(rest).map(([key, value]) => (
        <p key={key}>{key}: {String(value)}</p>
      ))}
    </section>
  );
}

function AddItemForm({ onAdd }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    setError("");
    try {
      await onAdd(name.trim());
      setName("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Add</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/items");
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = await res.json();
      setItems(Array.isArray(data) ? data : data.items ?? []);
    } catch (e) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  async function addItem(name) {
    const res = await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error("Failed to add item");
    let created = null;
    try {
      created = await res.json();
    } catch {}
    const item = created && created.name ? created : { id: Date.now(), name };
    setItems((prev) => [...prev, item]);
  }

  if (selected) {
    return (
      <main>
        <ItemDetail item={selected} onBack={() => setSelected(null)} />
      </main>
    );
  }

  return (
    <main>
      <h1>Items</h1>
      <AddItemForm onAdd={addItem} />
      {loading && <p role="status">Loading...</p>}
      {error && <p role="alert">Error: {error}</p>}
      {!loading && !error && <ItemList items={items} onSelect={setSelected} />}
    </main>
  );
}
