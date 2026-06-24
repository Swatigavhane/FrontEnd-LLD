import React, { useEffect, useRef, useState } from 'react';
import "./index.css";

function StopWatch(){
    const [hours, setHours] = useState(0)
    const [minutes, setMinutes] = useState(0)
    const [seconds, setSeconds] = useState(0)
    const [operations , setOperations] = useState(null)

    let timeStampRef = useRef(null);
    useEffect(() => {

        const callback = (timeStamp) => {
            //console.log(timeStamp)
            if(!timeStampRef.current) {
                console.log('updating')
                timeStampRef.current = timeStamp;
            }
            console.log(timeStamp - timeStampRef.current)
            if(timeStamp - timeStampRef.current >= 1000){
                console.log
                console.log({seconds , minutes})
                if(seconds < 10){
                    console.log('set seconds')
                    setSeconds(prev => prev +1)
                }
                else if(seconds == 60 && minutes < 20){
                    console.log('set minutes')
                    setMinutes(prev => {
                     const test = prev + 1;
                     return test
                    });
                }
                else if(minutes == 60 && hours < 20){
                    // setSeconds(0);
                    // setMinutes(0);
                    setHours(prev => prev + 1);
                }
                timeStampRef.current = timeStamp;
            }
            window.requestAnimationFrame(callback);
        }
        if(operations == 'start' || operations == 'resume'){
            window.requestAnimationFrame(callback);
        }
    
        return () => {
            window.cancelAnimationFrame(callback)
        }
    }, [operations])

    useEffect(() => {
        setSeconds(0);
    },[minutes])

    
    console.log({seconds , minutes})
    return <div style={{marginTop: '30px' }}>
        {
            ["start","pause" , "resume"].map(op => <button  onClick={() => setOperations(op)}>{op}</button>)
        }
        <h2>0{hours}:0{minutes}:{seconds}</h2>
    </div>
}
export default StopWatch;