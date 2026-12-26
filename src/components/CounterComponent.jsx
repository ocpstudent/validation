import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { INCREMENT } from '../redux/type/type';

const CounterComponent = () => {
    const data = useSelector((state) => state);
    console.log(data);
    const dispatch = useDispatch()
    return (
        <>
            <div>
                CounterComponent {data.count}
            </div>
            <button onClick={() => dispatch({ type: INCREMENT })}>Increment</button>
        </>
    )
}

export default CounterComponent
