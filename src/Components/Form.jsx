import React from 'react'
import FormIn from './FormIn'
import FormOut from './FormOut'

const Form = ({addData, details, Delete}) => {
  return (
    <>
      <FormIn addData={addData}/>
      <FormOut details={details} Delete={Delete}/>
    </>
  )
}

export default Form
