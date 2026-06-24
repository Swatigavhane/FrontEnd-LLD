import React, { useContext } from 'react';
import { ModalContext } from "./ModalContext";
import ModalProvider from './ModalContext'

function Example2() {

    const { openModal, closeModal } = useContext(ModalContext);
    return <div>
        <button onClick={() => {
            openModal({
                id: "modal2",
                content: <div>This is high priority content</div>,
                priority: 3,
                primaryActionBtn: true,
                secondaryActionBtn: true
            })
        }}>open Modal 2</button>
    </div>
}

function Example() {

    const { openModal } = useContext(ModalContext);
    return <button onClick={() => {
            openModal({
                id: "modal1",
                content: <div><Example2 /></div>,
                priority: 1,
                primaryActionBtn: true,
                secondaryActionBtn: true
            })
        }}>open Modal</button>
}
export default Example;