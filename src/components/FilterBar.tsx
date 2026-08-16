import { useAppDispatch, useAppSelector } from "../app/hooks";
import { setFilterCeremony, setFilterStatus, Ceremony, RsvpStatus } from "../features/guests/guestsSlice";

const CEREMONIES: (Ceremony | "All")[] = ["All", "Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"];
const STATUSES: (RsvpStatus | "All")[] = ["All", "pending", "confirmed", "declined"];

export default function FilterBar() {
  const dispatch = useAppDispatch();
  const filterCeremony = useAppSelector((s) => s.guests.filterCeremony);
  const filterStatus = useAppSelector((s) => s.guests.filterStatus);

  return (
    <div className="filter-bar">
      <select
        value={filterCeremony}
        onChange={(e) => dispatch(setFilterCeremony(e.target.value as Ceremony | "All"))}
      >
        {CEREMONIES.map((c) => (
          <option key={c} value={c}>
            {c === "All" ? "All ceremonies" : c}
          </option>
        ))}
      </select>
      <select
        value={filterStatus}
        onChange={(e) => dispatch(setFilterStatus(e.target.value as RsvpStatus | "All"))}
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s === "All" ? "All statuses" : s[0].toUpperCase() + s.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}
