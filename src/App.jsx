import { useEffect, useState, useCallback } from "react";
import ItemList from "./components/ItemList.jsx";
import ItemDetail from "./components/ItemDetail.jsx";
import AddItemForm from "./components/AddItemForm.jsx";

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
    await loadItems();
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
        </main>
  );
}

