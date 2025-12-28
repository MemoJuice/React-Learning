const Book = ({data, children}) => {
//JS
    console.log(data);
//JSX
  return (
    <div>
        {data.map((el,i) => {

            return (
                <h1 key={i}>{el.name}</h1>
            )
        })}
    </div>
  );
};

export default Book