import React from "react";
import './../styles/App.css';

function WeatherDisplay(props){
  return(
    <div>
      <p>{props.temperature}</p>
      <p>{props.conditions}</p>
    </div>
  );
}
