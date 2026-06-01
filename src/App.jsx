import { useEffect, useState } from "react";

import Countdown from "./components/Countdown";
import PasswordModal from "./components/PasswordModal";
import DailyGift from "./components/DailyGift";
import FlowerRain from "./components/FlowerRain";
import HeartBurst from "./components/HeartBurst";
import BirthdayPage from "./components/BirthdayPage";

import dailyContent from "./data/dailyContent";

import "./styles/App.css";
import "./styles/variables.css";
import "./styles/animations.css";
import "./styles/responsive.css";

function App() {
  const [loading, setLoading] = useState(true);

  const unlockStartDate = new Date("June 2, 2026");
  const today = new Date();

  const diffDays = Math.floor(
    (today - unlockStartDate) /
    (1000 * 60 * 60 * 24)
  );

  const currentDay =
    diffDays + 1 > 21
      ? 21
      : diffDays + 1;

  const [selectedDay, setSelectedDay] =
    useState(null);

  const [openedDay, setOpenedDay] =
    useState(null);

  const [openedDays, setOpenedDays] =
    useState(() => {
      const saved =
        localStorage.getItem("openedDays");

      return saved
        ? JSON.parse(saved)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      "openedDays",
      JSON.stringify(openedDays)
    );
  }, [openedDays]);

  const handleUnlockSuccess = () => {
    setOpenedDay(selectedDay);

    if (
      !openedDays.includes(
        selectedDay.day
      )
    ) {
      setOpenedDays([
        ...openedDays,
        selectedDay.day,
      ]);
    }
  };

  // ✅ THIS IS THE NEW BACK FUNCTION
  const handleBackHome = () => {
    setOpenedDay(null);
    setSelectedDay(null);
  };

  return (
    <>
      <FlowerRain />

      <div className="app">

        <header>
          <h1>
            ❤️ Birthday Countdown ❤️
          </h1>

          <p className="subtitle">
            A new surprise every day
          </p>
        </header>

        <Countdown />

        <div className="progress-box">
          <h3>
            Gifts Opened:{" "}
            {openedDays.length}/21
          </h3>
        </div>

        {/* SHOW GRID ONLY WHEN NOT VIEWING A GIFT */}
        {!openedDay && (
          <div className="days-grid">
            {dailyContent.map((day) => (
              <button
                key={day.day}
                className="day-btn"
                disabled={
                  day.day > currentDay
                }
                onClick={() =>
                  setSelectedDay(day)
                }
              >
                Day {day.day}
              </button>
            ))}
          </div>
        )}

        {/* PASSWORD MODAL */}
        {selectedDay && !openedDay && (
          <PasswordModal
            dayData={selectedDay}
            onSuccess={
              handleUnlockSuccess
            }
          />
        )}

        {/* GIFT VIEW */}
        {openedDay && (
          <>
            <HeartBurst />

            {openedDay.day === 21 ? (
              <BirthdayPage />
            ) : (
              <DailyGift
                dayData={openedDay}
                onBack={handleBackHome}
              />
            )}
          </>
        )}

      </div>
    </>
  );
}

export default App;