import React from "react";

function WeatherDisplay(props){
  return(
    <div>
      <p>{props.temperature}</p>
      <p>{props.conditions}</p>
    </div>
  );
}
