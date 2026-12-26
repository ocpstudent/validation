import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import StudentDataComponent from './components/StudentDataComponent'
import { useEffect } from 'react';
import { getStudnetData } from './redux/action/action';
import ReactHookFormExampple from './components/ReactHookFormExampple';
import ReactChartExample from './components/ReactChartExample';

function App() {
  // const data = useSelector((state) => state);
  // console.log(data);
  // const dispatch = useDispatch()
  // useEffect(() => {
  //   dispatch(getStudnetData())
  // }, [])
  return (
    <>
      <ReactChartExample />
    </>
  )
}

export default App
