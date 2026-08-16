import GuestForm from "./components/GuestForm";
import FilterBar from "./components/FilterBar";
import GuestList from "./components/GuestList";
import SummaryStats from "./components/SummaryStats";

export default function App() {
  return (
    <div className="page">
      <header className="page__header">
        <p className="eyebrow">Occasions</p>
        <h1>Guest List</h1>
        <p className="subtitle">Track RSVPs across every ceremony in one place.</p>
      </header>

      <SummaryStats />

      <section className="panel">
        <h2>Add a guest</h2>
        <GuestForm />
      </section>

      <section className="panel">
        <div className="panel__head">
          <h2>Guests</h2>
          <FilterBar />
        </div>
        <GuestList />
      </section>
    </div>
  );
}
