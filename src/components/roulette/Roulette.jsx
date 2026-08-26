import { useEffect, useRef, useState } from "react";
import "./Roulette.css";

function Roulette({ options }) {
    const [winner, setWinner] = useState(null);
    const [isSpinning, setIsSpinning] = useState(false);
    const spinTimeout = useRef(null);
    const colors = [
    "#e63946",
    "#f1fa8c",
    "#457b9d",
    "#2a9d8f",
    "#f4a261",
    "#8338ec",
    ];
    //calcula tamaño de cada sector dependiendo de la cantidad de opciones
    const sectorAngle = options.length > 0
    ? 360 / options.length
    : 0;
    const wheelBackground = options.length > 0
    ? `conic-gradient(${options
        .map((_, index) => {
            const startAngle = index * sectorAngle;
            const endAngle = (index + 1) * sectorAngle;
            const color = colors[index % colors.length];

            return `${color} ${startAngle}deg ${endAngle}deg`;
        })
        .join(", ")})`
    : "#dddddd";

    function handleSpin() {
        if (isSpinning || !Array.isArray(options) || options.length === 0) {
            return;
        }

        setWinner(null);
        setIsSpinning(true);

        spinTimeout.current = setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * options.length);
            setWinner(options[randomIndex]);
            setIsSpinning(false);
            spinTimeout.current = null;
        }, 2000);
    }

    useEffect(() => {
        return () => {
            if (spinTimeout.current !== null) {
                clearTimeout(spinTimeout.current);
            }
        };
    }, []);

    return (
        <div>
        <h2>Mi ruleta</h2>
            {options.map((option) => (
                <p key={option}>{option}</p>
            ))}
            <div className="roulette-pointer">
                ▼
            </div>
            <div
                className="roulette-wheel"
                style={{ background: wheelBackground }}
                >
                {options.map((option, index) => {
                    const labelAngle = index * sectorAngle + sectorAngle / 2;

                    return (
                        
                        <span
                            className="roulette-label"
                            key={`${option}-${index}`}
                            style={{
                                transform: `
                                    rotate(${labelAngle}deg)
                                    translateY(-90px)
                                    rotate(-${labelAngle}deg)
                                `,
                            }}
                        >
                            {option}
                        </span>
                    );
                })}
            </div>
            <button type="button" onClick={handleSpin} disabled={isSpinning}>
                {isSpinning ? "Girando..." : "Girar"}
            </button>
            {winner !== null && <p>Ganador: {winner}</p>}
        </div>
    );


}

export default Roulette;