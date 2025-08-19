import React, { useState } from 'react'

const App = () => {
  const [value,setvalue] = useState('')
  const [res,setres]= useState('')
  return (
    <>
      <div className='h-screen flex justify-center items-center  bg-gradient-to-br from-blue-400 to-blue-500'>
        <div className='min-h-fit w-[300px] rounded-2xl bg-gray-300/45'>
          <div className='text-neutral-400 font-semibold text-2xl min-h-[100px] w-full flex items-end flex-col justify-between py-4 px-7  bg-black/45 rounded-t-2xl rounded-b-none '>
              <h1>{value}</h1>
              <h1>{res}</h1>
          </div>
          <div className='grid grid-cols-4 gap-1 p-2'>
            <button onClick={e=>setvalue('')} className='h-12 bg-white/25 col-span-2'>AC</button>
            <button onClick={e=>setvalue(value.slice(0,-1))}  className='h-12 bg-white/25'>DEL</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>/</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>1</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>2</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>3</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>*</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>4</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>5</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>6</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>+</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>7</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>8</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>9</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>-</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>.</button>
            <button onClick={(e)=> setvalue(value+e.target.innerText)} className='h-12 bg-white/25'>0</button>
            <button onClick={e=>setres(eval(value).toString())}  className='h-12 bg-white/25 col-span-2'>=</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
