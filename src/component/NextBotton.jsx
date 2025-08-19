import React from 'react'

const NextBotton = (props) => {
  if(props.answer===null)return null
  if(props.index<props.numQuestion-1)
  return (
    <div className="navigation-button">
      <button className="next" onClick={()=>props.dispatch({type:"nextQuestion"})}>Next</button>
    </div>
   ) 
    if(props.index === props.numQuestion-1)
      return(
      <div className="navigation-button">
        <button className="finish" onClick={()=>props.dispatch({type:"finished"})}>Finish</button> </div>
      )
}

export default NextBotton
