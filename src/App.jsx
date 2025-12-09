import React, { useState, useEffect } from "react";
import Form from "./Components/Form";

import "./App.css";

function App() {
  const [data, setData] = useState([]);


  useEffect(() =>  {
      fetch("https://6936bc4af8dc350aff31f9e1.mockapi.io/Vishnu")
        .then(res => res.json())
        .then(apiData => setData(apiData))
        .catch(err => console.log("API Error:", err));
    
  }, []);

  const addData = (newItem) => setData([...data, newItem]);
  const Delete = (index) => setData(data.filter((_, i) => i !== index));

  return (
    <div>
              <Form addData={addData} details={data} Delete={Delete} />

    </div>
  );
}

export default App;
