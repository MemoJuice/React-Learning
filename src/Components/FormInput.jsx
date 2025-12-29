import { useState } from "react";

const FormInput = () => {
//JS
const [value, setValue] = useState({
    title: "",
    address: "",
});

console.log(value);
const hdlChange = (e) => {
    setValue({
        ...value,
        [e.target.name]: e.target.value,
    });
};

const hdlSubmit = (e) => {
    e.preventDefault()
    console.log(value);
    console.log("Hi");
}

// JSX (HTML+JS)
  return (
    <div>
        <h1>{value.title}</h1>
        <form onSubmit={hdlSubmit}>
        <label>Title:</label>
        <input
        name="title"
        onChange={(e)=>hdlChange(e)}
        />

        <label>Address:</label>
        <input
        name="address"
        onChange={(e)=>hdlChange(e)}
        />

        <button>Submit</button>
        </form>
    </div>
  )
}
export default FormInput