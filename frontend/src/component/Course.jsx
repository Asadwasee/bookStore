import Cards from './Cards'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

function Course() {
const [book, setBook] = useState([]);
useEffect(() => {
  const getBook = async () => {
    try {
     const res = await axios.get('http://localhost:4001/book')
     console.log(res.data);
     setBook(res.data);
     
    } catch (error) {
      console.log(error);
      
    }
  }
  getBook();
  }, []);

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div className='mt-28 items-center justify-center text-center'>
            <h1 className='md:text-4xl text-2xl font-bold '>We're delighted to have you <span className='text-pink-500'>Here!</span> </h1>
            <p className='mt-12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. A aspernatur eum amet perspiciatis ratione perferendis, ipsa exercitationem beatae, rem eius sed harum dicta dignissimos nobis voluptatem quibusdam vero suscipit nihili. Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab, enim!</p>
            <Link to="/">            
            <button className='bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300 mt-6'>Back</button>
</Link>
            </div>
        <div className='grid grid-cols-1 md:grid-cols-4 mt-12'>
            {
            book.map((item)=>( 
            <Cards key={item.id} item={item}/>))
            }
            </div>
      </div>

    </>
  )
}

export default Course