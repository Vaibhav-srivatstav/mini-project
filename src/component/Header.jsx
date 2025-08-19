import React from 'react'

const Header = (props) => {
  return (
    <div>
      <h1>Welcome to the Quiz</h1>
      <p>Total number of Questions : {props.numQuestion}</p>
      <button onClick={()=> props.dispatch({type:'start'})}>Start Quiz</button>
    </div>
  )
}
export default Header