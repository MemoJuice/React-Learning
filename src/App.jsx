import { useState } from "react";

const App = () => {0
// JS
  const [msg, setMsg] = useState("HELLO !!")
  const hdShow = () => {
    setMsg("Hi , EM DEV")
  };

//JSX
  return (
    <div>{msg}
    <button onClick={hdShow}>Submit!!</button>
    </div>
  )
};

export default App