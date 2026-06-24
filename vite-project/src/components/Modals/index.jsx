import React from 'react';
import "./index.css";

const baseIndex = 1000;
export function Modal(props) {
    const { id, title , primaryActionBtn , secondaryActionBtn , onClose , content , priority } = props
    return <div className='backdrop' style={{zIndex: baseIndex + priority}}>
        <div className='modal'>
            <div className='header'>
                <div className='title'>{title}</div>
                {
                    onClose ? <div className='close-action' onClick={() => onClose(id)}>❌</div> : null
                }
            </div>
            <div className='content'>
                {content}
            </div>
            <div className='footer'>
                {
                    primaryActionBtn ? <button>Save</button> : null
                }
                {
                    secondaryActionBtn ? <button>Cancel</button> : null
                }
            </div>
        </div>
    </div>
}