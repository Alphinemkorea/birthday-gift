import { useEffect, useState } from "react";

function LoadingScreen({ onFinish }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(onFinish, 500);
                    return 100;
                }
                return prev + 2;
            });
        }, 50);

        return () => clearInterval(timer);
    }, [onFinish]);

    return (
        <div className="loading-screen">
            <h1>❤️ For Megan ❤️</h1>

            <p>Preparing today's surprise...</p>

            <div className="loading-bar">
                <div
                    className="loading-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}

export default LoadingScreen;