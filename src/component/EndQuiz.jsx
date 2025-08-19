import React from 'react'
  

const EndQuiz = (props) => {
const percentage =()=> (props.point/(props.numQuestion*5))*100
  return (
    <section className="completion">
        <h2>Thank you for completing the Quiz !</h2>
        <span>You did well</span>
        <p className="result">You scored <strong>{props.point}</strong> out of {props.numQuestion*5} and your percentage is ({percentage()}%)</p>
        <p className="highscore">(HighScore : 65 points)</p>
        <button onClick ={()=>props.dispatch({type:"restart"})}>Restart Quiz</button>
    </section>
  )
}

export default EndQuiz
