import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getdata = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data)

  }

  useEffect(function () {
    getdata()
  }, [index])

  let printUserData = <h3 className='text-gray-400 text-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 '>Loading.....</h3>

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {

      return <div key={idx} className='bg-white text-gray-800 rounded-2xl scroll-smooth shadow-gray-400 shadow-lg'>

        <a href={elem.url} target='_blank'>
          <div className=' m-2 rounded-xl overflow-hidden'>
            <img className='h-40 w-48' src={elem.download_url} alt="" />
          </div>
          <h2 className='w-45 overflow-hidden m-2 text-lg font-semibold '>{elem.author}</h2>
        </a>
      </div>

    })
  }

  return (
    <div className='w-100% text-white overflow-auto h-screen '>

      {/* Data */}
      <div className='flex flex-wrap gap-10 shadow-2xl m-5 scroll-smooth h-[80%] '>
        {printUserData}
      </div>

      <div className='flex justify-center gap-8 items-center p-4'>

      {/* Prev Button */}
        <button style={{opacity : index == 1 ? .5:1}}
         onClick={() => {
          if (index > 1) {
            setIndex(index - 1)
            setUserData([])
          }
        }}
          className='bg-amber-400 text-sm px-4 py-2 font-semibold rounded active:scale-95 cursor-pointer text-black'>Prev</button>

        {/* Page number */}
        <h1 className=' text-white text-2xl'>Page {index}</h1>

        {/* Next Button */}
        <button onClick={() => {
          setUserData([])
          setIndex(index + 1)
        }}
          className='bg-amber-400 text-sm px-4 py-2 font-semibold rounded active:scale-95 cursor-pointer text-black'>Next</button>
      </div>
    </div>

  )
}

export default App
