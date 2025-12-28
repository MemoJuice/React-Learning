import Title from './Components/Title'
import Book from './Components/Book'

const App = () => {
  return (
    <div>
      <Title
      name="Easy React"
      price={500}
      />
      <Book
      title="Basic Javascript"
      author="Worapon Choonaunsri"
      />
    </div>
  );
};

export default App;