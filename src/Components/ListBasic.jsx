const ListBasic = (props) => {
    const {EM} = props;
    console.log(EM[1].name);
  return (
    <div>ListBasic
        {
            EM.map((el,i)=> {
                return (
                    <h1 key={i}>{el.name}</h1>
                )})
        }
    </div>
  )
}

export default ListBasic