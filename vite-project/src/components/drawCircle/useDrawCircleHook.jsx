import React, { useEffect, useState } from 'react';
import "./index.css"
const COLORS = ["red", "blue", "green", "orange", "purple"];
export function useDrawCircleHook(containerRef) {
    const [undoStack, setUndoStack] = useState([])
    const [redoStack, setredoStack] = useState([])
    useEffect(() => {
        function drawCirlcle(e) {
            console.log({e})
            const { offsetX, offsetY } = e;
            const circleEle = document.createElement("div");
            
            circleEle.style.position = 'absolute';
            circleEle.style.top = `${offsetY - 50}px`;
            circleEle.style.left = `${offsetX - 50}px` ;
            circleEle.style.height = '100px';
            circleEle.style.width = '100px';
            circleEle.style.borderRadius = '50%';
            console.log(COLORS.indexOf(Math.ceil(Math.random() * 5)))
            circleEle.style.backgroundColor = "red";

            const Id = 'circle' + Math.random();

            circleEle.id = Id;
            console.log({containerRef})
            if(containerRef.current){
                containerRef.current.appendChild(circleEle);
            }
            

            setUndoStack((prev => {
                const state = [...prev];
                state.push(circleEle);
                return state;
            }))
        }


        if(containerRef.current){
            window.addEventListener('click', drawCirlcle)
        }
        

        return () => {
             if(containerRef.current){
                window.removeEventListener('click' , drawCirlcle)
             }
        }
    }, [containerRef.current])

    const onUndoClick = () => {
        const lastElement = undoStack.pop();
        setredoStack((prev => {
            const state = [...prev];
            state.push(lastElement);
            return state;
        }))
        if(containerRef.current){
            containerRef.current.removeChild(lastElement);
        }
    }
    const onRedoClick = () => {
        const redo_stack = [...redoStack];
        const lastElement = redo_stack.pop();
        setredoStack(redo_stack)
        if(containerRef.current) {
            containerRef.current.appendChild(lastElement);
        }
    }
    const onResetClick = () => {
        setUndoStack([]);
        setredoStack([]);
        containerRef.current.innerHTML = "";
    }
    return { onUndoClick, onRedoClick, onResetClick , redoStack , undoStack};
}