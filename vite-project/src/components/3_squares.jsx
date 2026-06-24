import React, { useEffect, useState } from 'react';
import "./index.css";

function Squares_3() {
    const [order,setOrder] = useState([])
    const [unwinding,setUnwinding]=useState(false)

    const onSquareClick = (event) => {

        setOrder(prev =>{
            return [...prev , event.target.id*1]
        })
    }

    console.log({order})
    useEffect(() => {
        let timeout;
        const processUnwinding = () => {
            console.log('unwinding')
            if(order.length) {
                timeout = setTimeout(() => {
                setOrder((prev) => {
                    const newState = [...prev];
                    newState.pop();
                    return newState;
                });
            }, 1000);
            }
            else {
                setUnwinding(false);
            }
        };
        if(order.length == 3){
            processUnwinding()
            setUnwinding(true);
        }
        if(unwinding){
            processUnwinding();
        }

        return () => {
            clearTimeout(timeout);
        }
    },[order]);

    const squareMarginLeft = [40 , 0 , 40];
    return <div className='container'>{
         [0,1,2].map(sqaure => (<div 
            className={`sqaure mar-${squareMarginLeft[sqaure]} ${order.indexOf(sqaure) >= 0 ? 'clicked' : ''}`} 
            id={sqaure} 
            onClick={onSquareClick}>

            {order.length}
            </div>))
    }
    </div>
}
export default Squares_3;