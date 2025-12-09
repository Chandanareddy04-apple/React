import React, { useRef } from 'react'

const FormIn = ({addData}) => {
    let inputData=useRef();
    let reg=useRef();
    let cgpa=useRef();

    function handleAdd(e){
        e.preventDefault();
        let encrypted = btoa(cgpa.current.value);
       

        let newData={
            name:inputData.current.value,
            reg:reg.current.value,
            cgpa:encrypted,
            
        }
        addData(newData);
        inputData.current.value="";
        reg.current.value="";
        cgpa.current.value="";
    }

  return (
    <>
    <form onSubmit={(e)=>handleAdd(e)} className='bg-blue-700 p-4 text-white text-center space-x-6 font-semibold'>
        <input ref={inputData} type="email" name='' id=''placeholder='Enter Your Email' className='border p-2 rounded-md'/>
        <input ref={reg} type="tel" name="" id="" placeholder='Enter Your Mobile Number' className='border p-2 rounded-md' minLength={10} maxLength={12}/>
        <input ref={cgpa} type="password" name='' id='' placeholder='Enter Your Password' className="border p-2 rounded-md"/>
        <button type="submit"  className='bg-blue-400 p-2 rounded-md shadow-md cursor-pointer  hover:bg-white hover:text-blue-400   '>Add Data</button>
    </form></>
  )
}

export default FormIn