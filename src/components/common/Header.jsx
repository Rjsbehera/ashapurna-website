import React, { useState } from 'react'
import { RiArrowDownSLine } from "react-icons/ri";

export default function Header() {
    let [openMediaMenu,setOpenMediaMenu]=useState(false)
  return (
    <>
    <header className='bg-white w-full sticky top-0 z-10 shadow-lg p-10'>
        <div className='ralative max-w-full mx-auto flex justify-between items-center'>
            <figure className='absolute left-5 top-4 shadow-md w-24 h-18 lg:w-44 lg:h-32 bg-white'>
                <img className='w-[100%] h-[100%]' src="https://ashapurna.com/assets/dark-logo.svg" alt="" />
            </figure>
            <nav className='absolute right-4'>
                <ul className='flex items-center gap-5'>
                    <li className='text-[18px] px-5 py-3'>Home</li>
                    <li className='text-[18px] px-5 py-3'>About Us</li>
                    <li className='text-[18px] px-5 py-3'>Projects</li>
                    <li className={`relative text-[18px] px-5 py-3 flex items-center duration-500 ease-in-out cursor-pointer`}
                     onMouseEnter={()=>setOpenMediaMenu(true)}
                     onMouseLeave={()=>setOpenMediaMenu(false)}>
                        Media <RiArrowDownSLine className='text-red-500 text-2xl' />
                    {
                        openMediaMenu &&
                         <ul className='absolute top-full left-5 w-47 bg-black text-white shadow-lg rounded'>
                        <li className='px-3 py-2 hover:bg-gray-400'>News</li>
                        <li className='px-3 py-2 hover:bg-gray-400'>Events</li>
                        <li className='px-3 py-2 hover:bg-gray-400'>Awards</li>
                        <li className='px-3 py-2 hover:bg-gray-400'>Blogs</li>
                        <li className='px-3 py-2 hover:bg-gray-400'>NPI Corner</li>
                     </ul>
                    }
                    
                    </li>
                    <li className='text-[18px] px-5 py-3'>Careers</li>
                    <li className='text-[18px] px-5 py-3'>Contact Us</li>
                </ul>
            </nav>
        </div>
    </header>
    </>
  )
}
