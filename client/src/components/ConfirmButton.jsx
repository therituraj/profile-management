import React, { useId, useRef } from 'react'

// A button that asks for confirmation in a dialog before calling onConfirm.
const ConfirmButton = ({ title, text, confirmLabel, onConfirm, children, ...buttonProps }) => {
  const dialog = useRef(null)
  const titleId = useId()

  const confirm = () => {
    dialog.current.close()
    onConfirm()
  }

  return (
    <>
      <button type="button" {...buttonProps} onClick={() => dialog.current.showModal()}>{children}</button>
      <dialog ref={dialog} aria-labelledby={titleId}>
        <h2 id={titleId}>{title}</h2>
        <p className="muted">{text}</p>
        <div className="actions">
          <button type="button" className="btn btn-light" onClick={() => dialog.current.close()}>Cancel</button>
          <button type="button" className="btn btn-danger" onClick={confirm}>{confirmLabel}</button>
        </div>
      </dialog>
    </>
  )
}

export default ConfirmButton
