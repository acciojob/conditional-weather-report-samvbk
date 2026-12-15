import React from "react";

function weatherDisplay(props){
  return(
    <div>
      <p>{props.temperature}</p>
      <p>{props.conditions}</p>
    </div>
  );
}
