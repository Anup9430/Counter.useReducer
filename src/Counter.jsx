import React, { useReducer } from 'react'

const initialState={count:0};

function reducer (state, action){
    switch(action.type){
        case "Inc":
            return{ count: state.count + 1};

        case "Dec":
            return { count: state.count -1};

        case "reset":
            return { count:0};
            
        default:
            return state;
        
    }

}

const Counter = () => {
    const [state, dipatch]=useReducer(reducer, initialState)
  return (

    <div className='bg-amber-200 flex justify-center items-center h-screen'>

        <div className='shadow-amber-950 shadow-lg flex justify-center items-center h-80 w-150 flex-col bg-gray-400 gap-10'>
              <h1 className=' font-bold text-4xl '>Counter: {state.count}</h1>
        <div className='flex gap-5 '>
         <button className='cursor-pointer h-10 w-35 bg-amber-700 text-white rounded-3xl' onClick={()=> dipatch({type:"Inc"})}>Increament</button>
        <button className='cursor-pointer  h-10 w-35 bg-red-600 text-white rounded-3xl' onClick={()=> dipatch({type:"Dec"})}>Deccreament</button>
        <button className='cursor-pointer  h-10 w-35 bg-yellow-600 text-white rounded-3xl' onClick={()=> dipatch({type:"reset"})}>Reset</button>
      
        </div>
      
        </div>
      
    </div>
  )
}

export default Counter
