const quotes = [
    "You're appreciated ❤️",
    "Never stop being yourself.",
    "Your smile changes rooms.",
    "You're stronger than you think.",
    "The best is still ahead."
];

function QuoteBox() {
    const random =
        quotes[
        Math.floor(
            Math.random() * quotes.length
        )
        ];

    return (
        <div className="quote-box">
            {random}
        </div>
    );
}

export default QuoteBox;