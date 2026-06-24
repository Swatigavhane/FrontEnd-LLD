import React, { useEffect, useRef, useState  } from 'react';
import "./index.css";

const StarIcon = ({isFilled = false , onMouseHover , value , onSubmitRating}) => {
    return <div data-value={value} onMouseOver={() => onMouseHover(value)} className={`star-icon ${isFilled}`} onClick={onSubmitRating}>
        
    </div>
}
function StarWidgetFeedback() {
    const [rating, setRating]=useState(0);
    const [toBeRating , setToBeRating] = useState(0);

    const handleMouseHover = (value) => {
        setToBeRating(value)
    }
    const onSubmitRating = (e) => {
        console.log({e});
    }
    console.log({toBeRating})
    return <div className='feedback'>
        {
            new Array(5).fill(0).map((_ , index) => <StarIcon onMouseHover={handleMouseHover} value={index} isFilled={index <= toBeRating ? true : false} />)
        }
    </div>
}
export default StarWidgetFeedback