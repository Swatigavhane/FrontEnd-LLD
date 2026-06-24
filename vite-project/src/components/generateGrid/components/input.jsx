import React, { useState } from 'react';

function GridSizeInput({onSubmit,onInputChange}){
    return <div>
        <div>
            <label htmlFor='grid-input'>Grid Size</label>
            <input type='number'
             placeholder='Enter Grid Size(N*N)' 
             name="grid-input" 
             aria-label='grid-input'
             onChange={onInputChange}
             />
        </div>
        <div>
            <button onClick={onSubmit}>Submit</button>
        </div>
    </div>
}
export default GridSizeInput;