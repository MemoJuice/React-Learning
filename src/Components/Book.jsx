
//data is [Value, Index, Array]
const Book = ({data}) => {
    //JS

    //JSX
  return (
    <div>
        {data.map((item)=> {
            return (
                <li key={item.id}>{item.name}</li>
            )
        })}
    </div>
  )
}

export default Book