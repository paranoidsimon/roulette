import { useState } from "react";


function OptionList({ options, setOptions }) {
    
    const [newOption, setNewOption] = useState("");

    //agregar elementos a array
    function handleAdd(){
        //borra los espacios al principio y al final
        if(newOption.trim() === ""){
            return;
        }
        //nuevo array
        const updatedOptions = [...options, newOption.trim()];
        //actualiza el estado
        setOptions(updatedOptions);
        //agrega nueva opcion
        setNewOption("");
    }
    //eliminar elementos de array
    function handleDelete(optionToDelete) {
            
            //nueva lista
        const updatedOptions = options.filter(
        (option) => option !== optionToDelete );

        //actualiza el estado
        setOptions(updatedOptions);
    }

    return (
        <div>
            <h2>Opciones</h2>

            {options.map((option) => (
                <div key={option}>
                <span>{option}</span>

                <button onClick={() => handleDelete(option)}>
                    Eliminar
                </button>
                </div>
            ))}

            <input
                type="text"
                value={newOption}
                onChange={(event) => setNewOption(event.target.value)}
            />
            <button onClick={handleAdd}>Agregar</button>
        </div>
    );
}

export default OptionList;