import { useState } from 'react'
import './App.css'
import Roulette from './components/roulette/Roulette'
import OptionList from "./components/optionlist/OptionList";
function App() {
  const [options, setOptions] = useState([
    "1",
    "2"
  ]);
  return (
        <div>
            <h1>Ruleta</h1>

            <Roulette options={options}/>
            <OptionList options={options} setOptions={setOptions}/>
        </div>
    );
}

export default App
