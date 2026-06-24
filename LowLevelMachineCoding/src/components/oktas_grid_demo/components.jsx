import React, { useState } from "react";
import "./index.css"

export function Grid({ size , onGridClick , filledCell }) {

    const renderGrid = () => {
        const rows = []
        for (let i = 0; i < size; i++) {
            const columns = []
            for (let j = 0; j < size; j++) {
                const colID = `row-${i}-col-${j}`
                const col = <div className="col" key={colID} id={colID} onClick={onGridClick} >{filledCell[colID] ?? ""}</div>
                columns.push(col);
            }
            const row = <div className="row" key={`row-${i}`}>{columns}</div>
            rows.push(row);
        }
        return rows
    }

    return <div className="grid">
        {renderGrid()}
    </div>
}
export default Grid;

export function GridSizeInput({onInputChange, onSumbit}) {
    return <div>
        <div>
        <label>Grid Size:</label>
          <input name="size" type="number" onChange={onInputChange} />
        </div>
        <div>
            <button onClick={onSumbit}>Generate</button>
        </div>
        
    </div>
}