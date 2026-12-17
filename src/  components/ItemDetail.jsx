export default function ItemDetail({ item, onBack }) {
  const { id, name, ...rest } = item;
  return (
    <section aria-label="Item details">
      <button type="button" onClick={onBack}>Back</button>
      <h2>{name}</h2>
      <dl>
        {Object.entries(rest).map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{String(value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
