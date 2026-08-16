import { useAppSelector } from "../app/hooks";
import { selectSummary } from "../features/guests/guestsSlice";

export default function SummaryStats() {
  const { totalHeads, confirmed, pending, declined, totalEntries } = useAppSelector(selectSummary);

  return (
    <div className="summary-stats">
      <div className="summary-stats__item">
        <span className="summary-stats__value">{totalHeads}</span>
        <span className="summary-stats__label">Total headcount</span>
      </div>
      <div className="summary-stats__item">
        <span className="summary-stats__value">{totalEntries}</span>
        <span className="summary-stats__label">Guest entries</span>
      </div>
      <div className="summary-stats__item">
        <span className="summary-stats__value">{confirmed}</span>
        <span className="summary-stats__label">Confirmed</span>
      </div>
      <div className="summary-stats__item">
        <span className="summary-stats__value">{pending}</span>
        <span className="summary-stats__label">Pending</span>
      </div>
      <div className="summary-stats__item">
        <span className="summary-stats__value">{declined}</span>
        <span className="summary-stats__label">Declined</span>
      </div>
    </div>
  );
}
