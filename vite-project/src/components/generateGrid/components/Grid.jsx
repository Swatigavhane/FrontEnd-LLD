import React, { useEffect, useState } from 'react';
import "../index.css";

function Grid({size,onCellClick, clickedCells}){
    
    console.log({clickedCells})
    const generateGrid = () => {
        const rows = []
        for(let i=0;i<size;i++){
            const columns = []
            for(let j=0;j<size;j++){
                const col_id = `row-${i}-col-${j}`;
                const classNames = `col ${clickedCells.indexOf(col_id) >= 0 ? 'clicked' : ''}`
                const colEle = <div className={classNames} id={col_id} onClick={onCellClick}></div>
                columns.push(colEle);
            }
            const rowEle = <div className='row'  id={`row-${i}`}>{columns}</div>
            rows.push(rowEle);
        }
        return rows;
    }
    return <div className='grid'>
        {generateGrid()}
    </div>
}
export default Grid;