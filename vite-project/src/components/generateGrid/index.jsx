import React, { useEffect, useState } from 'react';
import Grid from './components/Grid'
import GridInput from './components/input'
import "./index.css";
function delay(func, delay) {
    let timeout = null;
    return function (...args) {
        if (timeout) clearTimeout(timeout);
        setTimeout(() => {
            func(args);
        }, delay)
    }
}
function GenerateGrid() {

    const [size, setSize] = useState(0);
    const [generateGrid, setGenerateGrid] = useState(false);
    const [clickedCells, setClickedCells] = useState([]);
    const [reset, setReset] = useState(false);
    const [start, setStart] = useState(false);

    const handleCellClick = (e) => {
        const cellID = e.target.id;
            setClickedCells(prev => {
                const newState = [...prev];
                console.log({newState})
                if(newState.indexOf(cellID) < 0){
                    newState.push(cellID);
                }
                return newState
            })
    }

    const handleUndo = () => {
        if (clickedCells.length > 0) {
            setClickedCells((prev) => {
                const cells = [...prev];
                cells.pop();
                return cells;
            })
        }
    }
    const delayedUndo = delay(handleUndo, 500);
    useEffect(() => {
        if (start) {
            if(clickedCells.length == 0){
                setStart(false)
            }
            handleUndo();
        }
        if (reset) {
            if(clickedCells.length == 0){
                setReset(false)
            }
            delayedUndo();
        }
    }, [clickedCells, start, reset]);

    //console.log({clickedCells , start, reset});

    return <div className='container'>
        <GridInput
            onSubmit={() => setGenerateGrid(true)}
            onInputChange={(e) => setSize(e.target.value)} />
        <div className='grid-operations'>
            <button className='undo' onClick={() => setStart(true)}>Start</button>
            <button  onClick={handleUndo}>Undo</button>
            <button onClick={() => setReset(true)}>Reset</button>
        </div>
        {
            generateGrid && <Grid size={size} onCellClick={handleCellClick} clickedCells={clickedCells} /> 
        }
    </div>
}
export default GenerateGrid