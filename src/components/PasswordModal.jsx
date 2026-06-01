import { useState } from "react";

function PasswordModal({
    dayData,
    onSuccess,
}) {
    const [password, setPassword] =
        useState("");

    const [error, setError] =
        useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            password.trim() ===
            dayData.password
        ) {
            setError("");
            onSuccess();
        } else {
            setError(
                "Incorrect password ❤️"
            );
        }
    };

    return (
        <div className="modal-overlay">

            <div className="modal">

                <h2>
                    Unlock Day {dayData.day}
                </h2>

                <p>
                    Enter today's secret password
                </p>

                <form
                    onSubmit={handleSubmit}
                >
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(
                                e.target.value
                            )
                        }
                    />

                    <button type="submit">
                        Unlock ❤️
                    </button>
                </form>

                {error && (
                    <p className="error">
                        {error}
                    </p>
                )}
            </div>

        </div>
    );
}

export default PasswordModal;