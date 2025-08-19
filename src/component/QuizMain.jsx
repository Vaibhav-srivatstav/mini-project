import React from 'react'
import Timer from './timer'

const QuizMain = (props) => {
  return (
    <div>
      <section className="Quiz"> 
        <div className="progress-container">
            <progress value={props.index+Number(props.answer!=null)}  max={props.numQuestion}></progress>
        </div>
        <div className="progress-info">
            <span className="question-count">Ques : {props.index+1}/{props.numQuestion}</span>
            <p>points : {props.point}/{props.numQuestion*5}</p>
            <Timer/>
        </div>
      </section>
    </div>
  )
}

export default QuizMain
