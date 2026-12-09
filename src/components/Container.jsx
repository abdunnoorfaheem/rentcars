import React from 'react'

const Container = ({className,children}) => {
  return (
    <>
    <div className={`${className} container m-auto`}>{children}</div>
    </>
  )
}

export default Container