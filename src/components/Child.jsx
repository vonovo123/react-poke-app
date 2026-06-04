import React, { forwardRef } from 'react'

const Child = ({ref}) => {
  return (
    <>
    <div>Child</div>
    <input ref={ref} />
    </>
    )
}

export default Child