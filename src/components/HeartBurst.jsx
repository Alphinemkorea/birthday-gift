import { useEffect, useState } from "react";

function HeartBurst() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const generatedHearts = Array.from(
      { length: 25 },
      (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        size: 20 + Math.random() * 20,
      })
    );

    setHearts(generatedHearts);
  }, []);

  return (
    <div className="hearts-container">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            fontSize: `${heart.size}px`,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}

export default HeartBurst;
