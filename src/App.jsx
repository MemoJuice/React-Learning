import FormInput from "./Components/FormInput";
import ListBasic from "./Components/ListBasic";

const App = () => {

      const users = [
        {id: 1, name: "DEV"},
        {id: 2, name: "POTAE"}
    ];

  return (
    <div>
      <FormInput/>
      <ListBasic EM={users} />
    </div>
  )
}

export default App