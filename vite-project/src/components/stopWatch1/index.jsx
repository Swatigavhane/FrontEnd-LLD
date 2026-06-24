import { useEffect, useState } from 'react';
import "./index.css";

function StopWatch() {
    const [hours, setHours] = useState(0)
    const [minutes, setMinutes] = useState(0)
    const [seconds, setSeconds] = useState(0)
    const [operations, setOperations] = useState(null)

    useEffect(() => {
        if (operations == 'start' || operations == 'resume') {
            console.log({seconds , minutes , hours})
            if (seconds < 20) {
                console.log('11')
                setTimeout(() => {
                    setSeconds(prev => prev + 1);
                },1000)
            }
            else if (seconds == 20 && minutes < 3) {
                console.log('22')
                setMinutes(prev => prev + 1);
                setSeconds(0)
            }
            else if (minutes == 3 && hours < 60) {
                setHours(prev => prev + 1);
                setSeconds(0);
            }
        }
        else if (operations == 'pause') {}

    }, [operations, seconds, minutes, hours])

    console.log({ seconds, minutes });
    return <div style={{ marginTop: '30px' }}>
        {
            ["start", "pause", "resume"].map(op => <button onClick={() => setOperations(op)}>{op}</button>)
        }
        <h2>0{hours}:0{minutes}:{seconds}</h2>
    </div>
}
export default StopWatch;