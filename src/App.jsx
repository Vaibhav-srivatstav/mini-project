import axios from 'axios'
import React, { useEffect, useReducer, useState } from 'react'
import Header from './component/Header'
import './App.css'
import Loading from './component/Loading'
import Error from './component/Error'
import Question from './component/Question'
import QuizMain from './component/QuizMain'
import NextBotton from './component/NextBotton'
import EndQuiz from './component/EndQuiz'


const initialState = {
  quizQuestion: [],
  status: 'loading',
  index: 0,
  answer: null,
  point: 0,
}
function reducer(state, action) {
  switch (action.type) {
    case 'fetch_success':
      return {
        ...state,
        quizQuestion: action.payload,
        status: 'ready'
      }
    case 'fetch_error':
      return {
        ...state,
        status: 'error'
      }
    case 'start':
      return {
        ...state,
        status: 'active'
      }
    case 'newAnswer':
      const isCorrect = action.payload === action.correctAnswer;
      return {
        ...state,
        answer: action.payload,
        point: isCorrect ? state.point+5 : state.point
      }
      case 'nextQuestion':
        return{
          ...state,
          index:state.index+1,
          answer:null
        }
        case 'finished':
          return{
            ...state,
            status:"finished",
          }
          case 'restart':
            return{
              quizQuestion:state.quizQuestion,
              status:'ready',
              answer:null,
              point:0,
              index:0,
            }
    default:
      return
  }
}
const App = () => {
  const [data, setData] = useState([])
  const [error, setError] = useState(true);
  const [state, dispatch] = useReducer(reducer, initialState);
  const { quizQuestion, status, index, answer, point } = state;
  console.log(answer);

  const numQuestion = quizQuestion.length
  useEffect(() => {
    const getdata = async () => {
      try {
        const response = await axios.get('https://opentdb.com/api.php?amount=20&category=18&type=multiple')
        if (response.data.response_code == 0) {
          const result = response.data.results
          setData(result)
          console.log(result)
          dispatch({ type: 'fetch_success', payload: result })
        }
      } catch (err) {
        setError(err)
        dispatch({ type: 'fetch_error' })
      }
    }
    getdata();
  }, [])
  return (
    <>
      {status === 'loading' && <Loading />}
      {status === 'error' && <Error />}
      {status === 'ready' && <Header numQuestion={numQuestion} dispatch={dispatch} />}
      {status === 'active' && <>
        <QuizMain numQuestion={numQuestion} index={index} point = {point} answer= {answer}/>
        <Question quizQuestion={quizQuestion[index]} dispatch={dispatch} answer={answer} />
        <NextBotton dispatch={dispatch} answer={answer} index={index} numQuestion={numQuestion}/> </>}
        {status==='finished' && <EndQuiz numQuestion={numQuestion} point={point} dispatch= {dispatch}/>}
    </>
  )
}

export default App
