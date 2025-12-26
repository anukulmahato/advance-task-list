


const Counter = ({counter, handleClickInc, handleClickDesc}) => {
    

  return (
    <div className="container">
        <div className="counter">
            <h2>{counter}</h2>
            <hr />
            <button onClick={() => handleClickDesc()} >--</button>
            <button onClick={() => handleClickInc()}>++</button>
        </div>
    </div>
  )
}

export default Counter