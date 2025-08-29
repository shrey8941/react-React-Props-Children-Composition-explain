import React from "react";

function Buttons(props){
    return(
        <button className="my-btn">{props.children}</button>
    )
}

export default Buttons