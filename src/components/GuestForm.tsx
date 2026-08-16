import { useState, FormEvent } from "react";
import { useAppDispatch } from "../app/hooks";
import { addGuest, Ceremony } from "../features/guests/guestsSlice";

const ALL_CEREMONIES: Ceremony[] = ["Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"];

export default function GuestForm() {
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [ceremonies, setCeremonies] = useState<Ceremony[]>([]);
  const [plusOnes, setPlusOnes] = useState(0);

  function toggleCeremony(c: Ceremony) {
    setCeremonies((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || ceremonies.length === 0) return;
    dispatch(addGuest(name.trim(), ceremonies, plusOnes));
    setName("");
    setCeremonies([]);
    setPlusOnes(0);
  }

  return (
    <form className="guest-form" onSubmit={handleSubmit}>
      <input
        placeholder="Guest or family name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <div className="guest-form__ceremonies">
        {ALL_CEREMONIES.map((c) => (
          <button
            type="button"
            key={c}
            className={`chip ${ceremonies.includes(c) ? "chip--active" : ""}`}
            onClick={() => toggleCeremony(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="guest-form__row">
        <label>
          Plus-ones
          <input
            type="number"
            min={0}
            value={plusOnes}
            onChange={(e) => setPlusOnes(Number(e.target.value))}
          />
        </label>
        <button type="submit" className="btn-primary">
          Add guest
        </button>
      </div>
    </form>
  );
}
