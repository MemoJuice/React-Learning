import Title from './Components/Title'
import Book from './Components/Book'

const App = () => {

  const user = [
    { id: 1, name: "EM"},
    { id: 2, name: "MEEN"}
  ]

  return (
    <div>
      <Title
      name="Easy React"
      price={500}
      />

      <Book data={user}>
        <p>
          Para.....
          <span>price</span>
        </p>
        <button>Submit</button>
      </Book>
    </div>
  );
};

export default App;