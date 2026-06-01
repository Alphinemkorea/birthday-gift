function BirthdayPage() {
    return (
        <div className="birthday-page">

            <div className="fireworks">
                🎆 🎇 🎆 🎇 🎆
            </div>

            <h1 className="birthday-title">
                🎉 HAPPY BIRTHDAY MEGAN 🎉
            </h1>

            <h2 className="birthday-subtitle">
                ❤️ June 21, 2026 ❤️
            </h2>

            <p className="birthday-message">
                Welcome to the final surprise.
                This countdown was built especially for you.
                Every day led to this moment.
                Happy Birthday ❤️
            </p>

            <div className="birthday-gallery">

                <img
                    src="/images/day21.jpg"
                    alt="Megan Birthday"
                    className="birthday-image"
                />

            </div>

            <div className="birthday-audio">

                <h3>
                    🎵 Birthday Song
                </h3>

                <audio controls>
                    <source
                        src="/songs/music21.mp3"
                        type="audio/mpeg"
                    />
                </audio>

            </div>

            <div className="confetti">
                🎉 🎊 🎉 🎊 🎉 🎊 🎉 🎊
            </div>

            <div className="love-letter">

                <h3>
                    ❤️ A Letter For Megan ❤️
                </h3>

                <p>
                    Happy Birthday Megan ❤️
                </p>

                <p>
                    It's honestly hard to believe we've been
                    friends for 10 years already. Looking back,
                    we've shared so many memories, so many
                    conversations, and so many moments that
                    have made our friendship what it is today.
                </p>

                <p>
                    Through all those years you've remained
                    one of the funniest, most supportive, and
                    most genuine people I know. No matter
                    what was happening, you've always had a
                    way of making people laugh, feel welcome,
                    and feel understood.
                </p>

                <p>
                    Thank you for being the kind of friend who
                    shows up when it matters. Thank you for
                    every conversation, every laugh, every
                    memory, and even for all the times you've
                    called me stupid 😂.
                </p>

                <p>
                    You have a personality that lights up every
                    room you walk into. Your kindness, humor,
                    confidence, and energy are things that make
                    people naturally want to be around you.
                </p>

                <p>
                    As you celebrate another birthday, I hope
                    this new year of your life brings you
                    happiness, success, peace, growth, and all
                    the things you've been hoping for.
                </p>

                <p>
                    I hope you continue chasing your dreams,
                    making memories, listening to your favorite
                    R&B music, wearing all the pink you want,
                    and being exactly who you are because the
                    world is genuinely better with someone like
                    you in it.
                </p>

                <p>
                    Thank you for being an amazing friend for
                    the last 10 years. No matter where life takes
                    us, those memories and this friendship will
                    always mean something special.
                </p>

                <p>
                    Happy Birthday Megan 🎉❤️
                </p>

                <p>
                    Enjoy your day. You deserve every bit of
                    happiness that comes your way.
                </p>

            </div>

            <button
                className="memory-button"
                onClick={() =>
                    window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                    })
                }
            >
                ❤️ Relive The Countdown ❤️
            </button>

        </div>
    );
}

export default BirthdayPage;