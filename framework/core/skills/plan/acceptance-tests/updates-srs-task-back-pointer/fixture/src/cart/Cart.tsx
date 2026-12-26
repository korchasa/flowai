import { useState } from "react";

export interface CartEntry {
  id: string;
  title: string;
  quantity: number;
}

export function Cart({ initial }: { initial: CartEntry[] }) {
  const [entries, setEntries] = useState<CartEntry[]>(initial);

  const handleAdd = (id: string, title: string) => {
    const found = entries.find((entry) => entry.id === id);
    if (found) {
      setEntries(
        entries.map((entry) =>
          entry.id === id ? { ...entry, quantity: entry.quantity + 1 } : entry
        ),
      );
    } else {
      setEntries([...entries, { id, title, quantity: 1 }]);
    }
  };

  const handleRemove = (id: string) => {
    const found = entries.find((entry) => entry.id === id);
    if (!found) return;
    if (found.quantity > 1) {
      setEntries(
        entries.map((entry) =>
          entry.id === id ? { ...entry, quantity: entry.quantity - 1 } : entry
        ),
      );
    } else {
      setEntries(entries.filter((entry) => entry.id !== id));
    }
  };

  return (
    <ul>
      {entries.map((entry) => (
        <li key={entry.id}>
          {entry.title} × {entry.quantity}
          <button onClick={() => handleAdd(entry.id, entry.title)}>+</button>
          <button onClick={() => handleRemove(entry.id)}>−</button>
        </li>
      ))}
    </ul>
  );
}
