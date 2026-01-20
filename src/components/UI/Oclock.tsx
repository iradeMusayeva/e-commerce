import { useState, useEffect } from "react";

const Oclock = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date()); // hər saniyə zamanı yeniləyir
        }, 1000);

        return () => clearInterval(timer); // component unmount olarsa intervali təmizləyir
    }, []);

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                gap: "20px",
                background: "red",
                color: "white",
                padding: "60px",
                fontWeight: "bold",
                fontSize: "1.2rem",
            }}
        >
            <div>



                <div className="time" style={{ display: "flex", gap: "10px", textAlign: "center" }}>
                    <div>
                        <h2>{time.getDay().toString().padStart(2, "0")}:</h2>
                        <p>Days</p>
                    </div>
                    <div>
                        <h2>{time.getHours().toString().padStart(2, "0")}:</h2>
                        <p>Hours</p>
                    </div>
                    <div>
                        <h2>{time.getMinutes().toString().padStart(2, "0")}:</h2>
                        <p>Minutes</p>
                    </div>
                    <div>
                        <h2>{time.getSeconds().toString().padStart(2, "0")}</h2>
                        <p>Seconds</p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Oclock;
