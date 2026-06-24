import React, { useEffect, useRef, useState } from "react";
import "./index.css";

const COLORS = ["red", "blue", "green", "orange", "purple"];
function DrawCircle(){

    const [cirlceStack, setCirlceStack]=useState([])
    const [isPerfomingAction, setPerfomingAction]=useState(false)
    const cirlcesContainerRef = useRef(null);


    const createCirlceElement = ({top , left}) => {
        console.log({top , left})
        const ele = document.createElement('div');
        ele.classList.add("circle");
        const ID = "circle" + Math.random();
        ele.id = ID;
        ele.style.position = "absolute";
        ele.style.top = `${top}px`;
        ele.style.left = `${left}px`;
        ele.style.backgroundColor = COLORS[Math.floor(Math.random() * (4 - 1 + 1)) + 0] 
        
        if(cirlcesContainerRef.current){
            cirlcesContainerRef.current.appendChild(ele);
            cirlceStack.push(ID);
        }
    }
    useEffect(() => {
        const handleClick = (e) => {
            if(cirlcesContainerRef.current.contains(e.target)) {
                const {offsetX, offsetY} = e;
            createCirlceElement({top: offsetY - 40 , left: offsetX- 40 });
            }
        }

        window.addEventListener('click' , handleClick)
        return () => {
            window.removeEventListener('click' , handleClick)
        }
    }, []);

    const onActionClick = (e) => {
        setPerfomingAction(true)
        const action = e.target.id;
        if(action === "undo") {
            if(cirlceStack.length){
                const circles = [...cirlceStack];
                const lastCircleId =  circles.pop();
                console.log({lastCircleId});
                const ele = document.getElementById(lastCircleId);
                if(cirlcesContainerRef.current) {
                    cirlcesContainerRef.current.removeChild(ele)
                }
                setCirlceStack(prev => {
                    const test = [...prev];
                    test.pop();
                    return test;
                });
                setPerfomingAction(false)
            }
        }
        else if(action === "undo"){
            
        }
        else if(action === "reset"){
            cirlcesContainerRef.current.innerHTML = <></>;
        }
    }

    return <div className="container">
        <div className="actions">
            <button onClick={onActionClick} id="undo">Undo</button>
            <button onClick={onActionClick} id="redo">Redo</button>
            <button onClick={onActionClick} id="reset">Reset</button>
        </div>
        <div className="cirlces-area" ref={cirlcesContainerRef}>

        </div>
    </div>
}
export default DrawCircle;