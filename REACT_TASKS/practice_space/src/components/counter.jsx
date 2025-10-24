// Task 1: Counter Component
// Task: Create a counter component with increment, decrement, and reset buttons. Use React hooks.
import { useState } from 'react';
import './counter.scss'
const Counter = () => {
    const [state,setstate] =useState(0);
    return (
          <div class='body'>
            <h1>count:{state}</h1>
     <button className="btn" onClick={()=>setstate(state+1)}>Increment</button>
     <button className="btn" onClick={()=>(setstate(state-1))}>Decrement</button>
     <button className="btn" onClick={()=>setstate(0)}>Reset    </button>
        </div>
    )
      
    
}

export default Counter;