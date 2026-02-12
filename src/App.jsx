import React, { useState } from 'react'
import Card from './Components/Card'

const App = () => {

  const [userName, setuserName] = useState('')
  const [useUrl, setuseUrl] = useState('')
  const [useRole, setuseRole] = useState('')
  const [useDesc, setuseDesc] = useState('')

  const localData = JSON.parse(localStorage.getItem('all-users')) || []

  const [allUsers, setallUsers] = useState(localData)


  const formHandler = (e) => {
    e.preventDefault();
    console.log('form submitted..')
    const newAllUsers = [...allUsers, { userName, useUrl, useRole, useDesc }]
    setallUsers(newAllUsers)
    localStorage.setItem('all-users', JSON.stringify(newAllUsers))

    setuserName('')
    setuseDesc('')
    setuseRole('')
    setuseUrl('')
  }
 const deleteHandler = (idx)=>{
      const copyAllUser = [...allUsers]
      copyAllUser.splice(idx,1)
      setallUsers(copyAllUser)
      localStorage.setItem('all-users', JSON.stringify(copyAllUser))

   }

  return (
    <div className='h-screen w-full bg-black text-white p-6 '>

      <form onSubmit={(e) => {
        formHandler(e);
      }} className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6 items-end '>
        <input className='p-4 bg-gray-400 rounded-xl' type="text" placeholder='Enter your name'
          value={userName}
          required
          onChange={(e) => {
            setuserName(e.target.value)
          }}
        />
        <input className='p-4 bg-gray-400 rounded-xl' type="text" placeholder='Enter Image Url'
          value={useUrl}
          required
          onChange={(e) => {
            setuseUrl(e.target.value)
          }}
        />
        <input className='p-4 bg-gray-400 rounded-xl' type="text" placeholder='Enter your Role'
          value={useRole}
          required
          onChange={(e) => {
            setuseRole(e.target.value)
          }}
        />
        <input className='p-4 bg-gray-400 rounded-xl' type="text" placeholder='Enter Description'
          value={useDesc}
          required
          onChange={(e) => {
            setuseDesc(e.target.value)
          }}
        />
        <button className='py-1 px-10 bg-blue-800 rounded-2xl text-xl font-semibold cursor-pointer active:bg-red-600 active:text-black'>Create User</button>
      </form>
      <div className='px-4 py-8 flex flex-wrap gap-4 sm:flex sm:max-h-full'>
        {
          allUsers.map((elem, idx) => {
            return <Card idx={idx} elem ={elem} deleteHandler = {deleteHandler}/>
          })
        }
      </div>
    </div>
  )
}

export default App
