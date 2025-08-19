import React, { useEffect, useState } from 'react'

const Option = (props) => {
  const [options, setOptions] = useState([]);

  useEffect(() => {
    if (props.quizQuestion) {
      const allOptions = [...props.quizQuestion.incorrect_answers, props.quizQuestion.correct_answer];
      console.log(allOptions);
      
     
      const shuffled = allOptions.sort(() => Math.random() - 0.5);
      setOptions(shuffled);
      console.log(shuffled);
      
    }
  }, [props.quizQuestion]);
const hasanswered = props.answer!=null;
  return (
    <div>     
        {options.map((option, index) => (
            <button className={`option ${props.answer ? option===props.quizQuestion.correct_answer?"correct":"wrong":""}`} key ={option} onClick={()=>props.dispatch({type:'newAnswer',payload:option , correctAnswer:props.quizQuestion.correct_answer})} disabled={hasanswered}>{option}</button>
          
        ))}
    </div>
  );
};



export default Option
