import { useEffect, useRef } from "react";
import Typewriter from "./Typewriter";

function DailyGift({ dayData, onBack }) {
    const audioRef = useRef(null);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;

            audioRef.current.play().catch(() => {
                console.log("Autoplay blocked");
            });
        }
    }, [dayData]);

    return (
        <div className="gift-card">

            <div className="gift-header">
                <h2>Day {dayData.day}</h2>
            </div>

            <Typewriter text={dayData.message} />

            {dayData.image && (
                <div className="media-section">
                    <img
                        src={dayData.image}
                        alt={`Day ${dayData.day}`}
                        className="gift-image"
                    />
                </div>
            )}

            {dayData.video && (
                <div className="media-section">
                    <video controls className="gift-video">
                        <source
                            src={dayData.video}
                            type="video/mp4"
                        />
                    </video>
                </div>
            )}

            {dayData.song && (
                <div className="audio-section">
                    <h3>🎵 Today's Song</h3>
                    <audio
                        ref={audioRef}
                        src={dayData.song}
                        autoPlay
                        controls
                    />
                </div>
            )}

            {/* BACK BUTTON */}
            <button
                className="back-button"
                onClick={onBack}
            >
                ⬅ Back to Home
            </button>

        </div>
    );
}

export default DailyGift;