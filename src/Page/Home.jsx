import React from 'react'
import Nav from '../Components/Nav/Nav'
import Head from '../Components/Block1/Head'
import About from '../Components/About/About'
import Pro from '../Components/Projects/Pro'

const Home = () => {
  return (
    <div className='bg-red-300 , w-screen, h-screen p-8'>
        
        <Nav/>
        <Head/>
        <About/>
        <Pro />
    </div>
  )
}

export default Home