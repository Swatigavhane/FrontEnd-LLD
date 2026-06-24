import React, { useEffect, useRef, useState } from 'react';
import { useDrawCircleHook } from "./useDrawCircleHook"
import "./index.css"
function DrawCirlces(){

    const [controls , setControls] = useState(["Undo","Redo","Reset"])
    const [cirles , setCircles] = useState([]);

    const containerRef = useRef()
    const container = document.getElementById("drawing-area")
    const { onUndoClick, onRedoClick, onResetClick , redoStack , undoStack} = useDrawCircleHook(containerRef)
    
    const handleControlClick = (e) => {
        const op = e.target.id
        if(op == "Undo"){
            onUndoClick()
        }
        else if(op == "Redo"){
            onRedoClick();
        }
        else if(op == "Reset"){
            onResetClick()
        }
    }
    return <div>
        <div className='controls-container'>
            {
                controls.map(operation => <button className='control-btn' onClick={handleControlClick} id={operation}>{operation}</button>)
            }
            <div className='drawing-area' id="drawing-area" ref={containerRef}>

            </div>
        </div>
    </div>
}
export default DrawCirlces;