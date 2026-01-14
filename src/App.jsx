import React, { useState } from 'react'

const App = () => {
  const [num, setNum] = useState(0)
function increment(){
setNum(num+1)
}
function decrement(){
setNum(num-1)
}


  return (
    <>
      <h1 className="bg-pink-400 text-4xl m-6 flex flex-col items-center justify-center">
      {num}
      </h1>
      <div className="flex justify-center gap-6">
        <button
          className="px-7 py-5 bg-yellow-800 text-2xl rounded"
          onClick={increment}
        >
          Increment
        </button>
        <button
          className="px-7 py-5 bg-yellow-800 text-2xl rounded"
          onClick={decrement}
        >
          Decrement
        </button>
      </div>
    </>
  )
}

export default App
