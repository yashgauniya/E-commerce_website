import React, { useState } from 'react'

function Demo() {

 const[loading,set_loading]=useState(true)
  const[error,set_error]=useState(false)

  function toggle(){

    set_loading(prev=>!prev)
    set_error(prev=>!prev)
  }

  function reset(){
    set_error(false)
    set_loading(false)
  }
      if(loading){
        return (
           <>
            <h1>Loading...</h1>
            
             <button onClick={toggle}  className='bg-red-300 px-8 py-2 rounded-xl'>Toggle</button>
             <button onClick={reset} className='bg-green-300 px-8 py-2 rounded-xl'>reset</button>
           </>
        )
        
      }
      if(error){
        return(
             <>
            <h1>error...</h1>
            <button onClick={toggle} className='bg-red-300 px-8 py-2 rounded-xl'>Toggle</button>
             <button onClick={reset} className='bg-green-300 px-8 py-2 rounded-xl'>reset</button>
           </>
        )
      }

  return (
    <div>
       <h1>hello</h1>
    </div>
  )
}

export default Demo
