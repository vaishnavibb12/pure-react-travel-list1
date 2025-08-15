export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">
        <em>start addng some item to your packing list</em>
      </p>
    );
  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100);
  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "you r ready to go"
          : ` You have ${numItems} item in your list, and you alredy packed ${numPacked}
        (${percentage}%)`}
      </em>
    </footer>
  );
}
