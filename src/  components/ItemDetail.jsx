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
