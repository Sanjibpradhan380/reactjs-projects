import React from 'react'

const Card = (props) => {
  return (
    <div className='h-[300px] w-[200px] bg-slate-200 py-2 px-4 rounded-2xl flex items-center  flex-col '>
              <img className='h-18 w-18 rounded-full mt-1' src={props.elem.useUrl} alt="" />
              <div className='space-y-3 flex items-center flex-col mt-4'>
                <h1 className='text-2xl font-medium text-black'>{props.elem.userName}</h1>
                <h3 className='font-medium text-blue-600'>{props.elem.useRole}</h3>
                <p className='text-green-600'>{props.elem.useDesc} </p>
                <button onClick={() =>{
                  props.deleteHandler(props.idx)
                }} className='bg-red-600 py-1 px-4 rounded-xl mt-5 active:bg-green-500 cursor-pointer'>Remove</button>
              </div>
            </div>
  )
}

export default Card
