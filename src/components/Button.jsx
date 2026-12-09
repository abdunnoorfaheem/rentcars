import React from 'react'

const Button = ({className,children}) => {
  return (
    <>

    <a href="#" className={`${className} py-4 px-8.5`}>{children}</a>
    
    </>
  )
}

export default Button