import React from 'react'
import './ButtonBox.css'

const ButtonBox = ({type,onClick,color,outline,children,disable=false}) => {
     const classes = `btn ${color ? `btn-${color}` : ''} ${outline ? 'btn-outline' : ''}`;
  return (
    <>
    <button disabled={disable} type={type} onClick={onClick} className={classes}>
{children}
    </button>
    </>
  )
}

export default React.memo(ButtonBox)