import React, { useEffect } from "react";
import "./index.css";

const PopupModal = ({ visible, onClose, children, modalContainerClassName, style }) => {
  useEffect(() => {
    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscapeKey);
    return () => {
      window.removeEventListener("keydown", handleEscapeKey);
    };
  }, [onClose]);
  return (
    <>
      {visible ? (
        <>
          <div className="modalOverLay" onClick={onClose}></div>
          <div
            className={`modalContainer ${modalContainerClassName}`}
            style={style}
          >
            {children}
          </div>
        </>
      ) : null}
    </>
  );
};

export default PopupModal;
