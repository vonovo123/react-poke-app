import React from "react";
import ReactDom from 'react-dom'
const modalStyle = {
    position:'fixed',
    top:'50%',
    left:'50%',
    transform:'translate(-50%, -50%)',
    backgroundColor:'#fff',
    padding:'50px',
    zIndex:1000
}

const overlayStyle = {
    position:'fixed',
    top:0,
    left:0,
    right:0,
    bottom:0,
    backgroundColor:'rgba(0, 0, 0, .7)',
    zIndex:1000
}
export interface ModalProps {
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
}
const Modal = ({open,onClose,children}: ModalProps) => {
    if(!open) return null;
    return ReactDom.createPortal (
        <>
            <div style={overlayStyle as React.CSSProperties}/> 
            <div style={modalStyle as React.CSSProperties}>
                {children}
                <button onClick={onClose}>close modal</button>
            </div>
        </>,
        document.getElementById('portal') as Element | DocumentFragment
    )
}

export default Modal;