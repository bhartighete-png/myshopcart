import { useReducer } from "react";

function Counter_UseReducer()
{
    const[count,dispatch]=useReducer(reducer,initialValue);
   const initialValue=0;
    function reducer(state,action)
    {
       
            switch(action.type)
            {
                case "INCREMENT":
                    return state+1;
                case "DECREMENT" :
                     return state-1;
                case "RESET":
                    return 0;
                default :
                     return state;
                    
            }
        
    }
 
   
    return (<>
               <h2>Count: {count}</h2>

            <button onClick={() => dispatch({type: "INCREMENT"})}>
                Increment
            </button>

            <button onClick={() => dispatch({type: "DECREMENT"})}>
                Decrement
            </button>

            <button onClick={() => dispatch({type: "RESET"})}>
                Reset
            </button>
       

    </>)
}
export default Counter_UseReducer;