import { useState } from "react";
import { useEffect } from "react";

import "./Clock.css"

function DigitalClock(){

    const [Time,setTime]=useState(new Date().toLocaleTimeString());


        useEffect(()=>{
            const timer=setInterval(()=>{
                setTime(new Date().toLocaleTimeString());
            },1000)
            return ()=>clearInterval(timer);
        },[])



        
    return(
        <div className="container text-center mt-5">


            <div className="card bg-success text-white p-4 shadow">
                <h2 className="mb-3">Digital Clock</h2>
            </div>

            <h1 className="display-4 .orbitron-rakesh">{Time}</h1>
        </div>
    );
}
export default DigitalClock;