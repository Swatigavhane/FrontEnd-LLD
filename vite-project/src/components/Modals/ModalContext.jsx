import React, { createContext, useState } from 'react';
import { Modal } from "./index"
export const ModalContext = createContext({
    modals: [],
    openModal: () => {},
    closeModal: () => {},
})

function ModalContextProvide({children}) {
    const [modals,setModals]=useState([]);

    const openModal = (modal) => {
        setModals(prev => {
            let modals = [...prev , modal];
            modals = modals.filter(modal => modal.priority >= modal.priority);
            return modals
        })
    }
    const closeModal = (id) => {
        console.log({id})
        setModals(prev => {
            let modals = [...prev];
            console.log({modals});
            modals = modals.filter(modal => modal.id != id);
            return modals
        })
    }
    return <ModalContext.Provider value={{
        modals: modals,
        openModal: openModal,
        closeModal: closeModal
    }}>
        {children}
        {
            modals.map(modal => <Modal onClose={closeModal} key={modal.id} {...modal}></Modal>)
        }
    </ModalContext.Provider>
}
export default ModalContextProvide;