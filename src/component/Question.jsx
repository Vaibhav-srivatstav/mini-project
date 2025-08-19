import React from 'react'
import Option from './Option'

const Question = (props) => {
  return (
    <div className="question-container">
      <h2 className="Question"> {props.quizQuestion.question}</h2>
      <Option quizQuestion={props.quizQuestion} dispatch={props.dispatch} answer={props.answer} />
      
    </div>
  )
}

export default Question
