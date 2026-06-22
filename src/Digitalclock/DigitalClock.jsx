import { useState } from "react";
import { useEffect } from "react";

import "./Clock.css"

function DigitalClock() {

    const [Time, setTime] = useState(new Date().toLocaleTimeString());


    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000)
        return () => clearInterval(timer);
    }, [])




    return (
        <div className="container text-center mt-5">


            <div className="card bg-success text-white p-4 shadow">
                <h2 className="mb-3">Digital Clock</h2>
            </div>
            <h1 className="display-4 .orbitron-rakesh">{Time}</h1>

            
            <div aria-label="Orange and tan hamster running in a metal wheel" role="img" class="wheel-and-hamster container col-lg-5">
                <div class="wheel"></div>
                <div class="hamster ">
                    <div class="hamster__body">
                        <div class="hamster__head">
                            <div class="hamster__ear"></div>
                            <div class="hamster__eye"></div>
                            <div class="hamster__nose"></div>
                        </div>
                        <div class="hamster__limb hamster__limb--fr"></div>
                        <div class="hamster__limb hamster__limb--fl"></div>
                        <div class="hamster__limb hamster__limb--br"></div>
                        <div class="hamster__limb hamster__limb--bl"></div>
                        <div class="hamster__tail"></div>
                    </div>
                </div>
                <div class="spoke"></div>
            </div>
        </div>
    );
}
export default DigitalClock;