import { useAppDispatch, useAppSelector } from "../app/hooks";
import { selectFilteredGuests, removeGuest, setStatus, RsvpStatus } from "../features/guests/guestsSlice";

const STATUS_OPTIONS: RsvpStatus[] = ["pending", "confirmed", "declined"];

export default function GuestList() {
  const guests = useAppSelector(selectFilteredGuests);
  const dispatch = useAppDispatch();

  if (guests.length === 0) {
    return <p className="guest-list__empty">No guests match the current filters.</p>;
  }

  return (
    <ul className="guest-list">
      {guests.map((guest) => (
        <li key={guest.id} className="guest-list__row">
          <div className="guest-list__info">
            <p className="guest-list__name">{guest.name}</p>
            <p className="guest-list__meta">
              {guest.ceremonies.join(", ")} · {guest.plusOnes} plus-one{guest.plusOnes === 1 ? "" : "s"}
            </p>
          </div>
          <select
            className={`status status--${guest.status}`}
            value={guest.status}
            onChange={(e) =>
              dispatch(setStatus({ id: guest.id, status: e.target.value as RsvpStatus }))
            }
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s[0].toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
          <button className="btn-remove" onClick={() => dispatch(removeGuest(guest.id))} aria-label={`Remove ${guest.name}`}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
