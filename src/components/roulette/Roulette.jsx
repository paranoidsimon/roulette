function Roulette({options}) {
    return (
        <div>
        <h2>Mi ruleta</h2>
            {options.map((option)=> (
                <p key={option}>{option}</p>
            ))}
        </div>
    );


}

export default Roulette;