import React, { useState } from 'react';
import { GridSizeInput, Grid } from "./components"
function GridDemo() {

    const [size, setSize] = useState(0);
    const [isGenerate, setIsGenerate] = useState(false);
    const [existingNumber, setExistingNumbers] = useState([1]);
    const [filledCell, setFilledCells] = useState({})

    
    const handleGridClick = (e) => {
        const cellID = e.target.id;
        const isEmptyCell = !filledCell[cellID];
        const value = isEmptyCell ? Math.max(...existingNumber) + 1 : Math.max(...existingNumber);
        existingNumber.push(value);
        setExistingNumbers(existingNumber);
        setFilledCells(prev => ({...prev , [cellID]: value}))
    }
    return <div>
        <GridSizeInput onSumbit={() => setIsGenerate(true)} onInputChange={(e) => setSize(e.target.value)} />
        {
            isGenerate ? <Grid size={size} onGridClick={handleGridClick} filledCell={filledCell}  /> : null
        }
    </div>
}
export default GridDemo;