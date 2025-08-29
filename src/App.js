import React from "react";
import './App.css'
import styles from './App.module.css'
import Friend from "./components/Friend";
import Buttons from "./components/Button";
import Card from "./components/Card";

function App(){
  return(
    <div className={styles.conatiner}>
    {/* props.name */}
{/* 
     <Friend name="Shubham"/>
     <Friend name="Shreyansh"/>
     <Friend name="Utkarsh"/> */}
     
    {/* props.children */}

     {/* <Buttons>Login</Buttons>
     <Buttons>Sign Up</Buttons>
     <Buttons>Submit Form</Buttons> */}
     
     <Card title="Statistics">
      <Card type="bar"/>
      <p>React data analysis</p>
     </Card>

    </div>
  )
}

export default App;