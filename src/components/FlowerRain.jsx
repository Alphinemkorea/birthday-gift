function FlowerRain() {
    const petals = Array.from({ length: 40 });

    return (
        <div className="flower-container">
            {petals.map((_, index) => (
                <span
                    key={index}
                    className="flower"
                    style={{
                        left: `${Math.random() * 100}%`,
                        animationDuration: `${8 + Math.random() * 10}s`,
                        animationDelay: `${Math.random() * 5}s`,
                        fontSize: `${16 + Math.random() * 20}px`,
                    }}
                >
                    🌸
                </span>
            ))}
        </div>
    );
}

export default FlowerRain;