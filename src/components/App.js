import {useState} from "react";
import React from "react";
import './../styles/App.css';
import WeatherDisplay from './WeatherDisplay.js' ;

const App = () => {
  const [temperature , setTemperature] = useState(25);
  const [conditions , setConditions] = useState("Sunny");
  return (
    <WeatherDisplay
      temperature = {temperature}
      conditions = {conditions}
    >
  )
}

export default App
