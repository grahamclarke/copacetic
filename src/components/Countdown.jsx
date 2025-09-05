import { useEffect, useState } from "react";
import { convertMilliseconds, countdownIn24Hours } from "../utils";

export default function Countdown(props) {
  const { handleChangePage, daysWords, datetime, day } = props;

  const targetMillis = datetime || Date.UTC(1944, 2, 17, 12, 0, 0);
  const [remainingMs, setRemainingMs] = useState(
    countdownIn24Hours(targetMillis)
  );
  const timer = convertMilliseconds(remainingMs);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingMs(countdownIn24Hours(targetMillis));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetMillis]);

  return (
    <div className="card countdown-card">
      <h1 className="item-header">Day{day}</h1>
      <div className="today-container">
        <div>
          <p>time remaining</p>
          <h3>
            {datetime
              ? `${Math.abs(timer.hours)}h ${Math.abs(
                  timer.minutes
                )}m ${Math.abs(timer.seconds)}s`
              : "23h 59m 59s"}
          </h3>
        </div>
        <div>
          <p>words for today</p>
          <h3>{daysWords.length}</h3>
        </div>
      </div>
      <button
        onClick={() => {
          handleChangePage(2);
        }}
        className="start-task"
      >
        <h6>Start</h6>
      </button>
    </div>
  );
}
