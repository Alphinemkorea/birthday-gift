import { useEffect, useState } from "react";

function Countdown() {
    const birthdayDate = new Date("June 21, 2026 00:00:00");

    const calculateTimeLeft = () => {
        const now = new Date();
        const difference = birthdayDate - now;

        if (difference <= 0) {
            return {
                days: 0,
                hours: 0,
                minutes: 0,
                seconds: 0,
            };
        }

        return {
            days: Math.floor(
                difference / (1000 * 60 * 60 * 24)
            ),
            hours: Math.floor(
                (difference / (1000 * 60 * 60)) % 24
            ),
            minutes: Math.floor(
                (difference / (1000 * 60)) % 60
            ),
            seconds: Math.floor(
                (difference / 1000) % 60
            ),
        };
    };

    const [timeLeft, setTimeLeft] = useState(
        calculateTimeLeft()
    );

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="countdown-container">
            <h2>Countdown To June 21, 2026 ❤️</h2>

            <div className="timer-grid">
                <div className="timer-box">
                    <span>{timeLeft.days}</span>
                    <p>Days</p>
                </div>

                <div className="timer-box">
                    <span>{timeLeft.hours}</span>
                    <p>Hours</p>
                </div>

                <div className="timer-box">
                    <span>{timeLeft.minutes}</span>
                    <p>Minutes</p>
                </div>

                <div className="timer-box">
                    <span>{timeLeft.seconds}</span>
                    <p>Seconds</p>
                </div>
            </div>
        </div>
    );
}

export default Countdown;