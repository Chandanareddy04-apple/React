import React from "react";

const FormOut = ({ details, Delete }) => {
  return (
    <div className="bg-white p-4 flex flex-col w-full items-center gap-2">

      
      <div className="grid grid-cols-4 w-[60%] font-bold border-2 border-black p-2 rounded-lg text-center bg-gray-200">
        <span>Index</span>
        <span>Email</span>
        <span>Mobile</span>
        <span>Action</span>
      </div>

    
      {details.map((each, index) => (
        <div key={each.id || index} className="grid grid-cols-4 w-[60%] border-2 border-black rounded-lg p-2 text-center">
          <span>{index + 1}</span>
          <span>{each.name}</span>
          <span>{each.reg}</span>

          <button
            onClick={() => Delete(index)}
            className="border bg-gray-300 p-1 rounded hover:bg-red-600 hover:text-white"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default FormOut;
