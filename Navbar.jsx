import React from 'react'

const Navbar = () => {
    return (<>

        <nav className='flex  justify-between bg-slate-700 text-white py-4 ' >
            <div className="logo"><span className='font-bold text-xl mx-9'>task_Mate</span></div>
            <ul className='flex gap-8 mx-9'>
                <li className='cursor-pointer hover:font-bold transition-all duration-50'>Home</li>
                <li className='cursor-pointer hover:font-bold transition-all duration-50'>Tasks</li>
                <li className='cursor-pointer hover:font-bold transition-all duration-50'>Calender</li>
                <li className='cursor-pointer hover:font-bold transition-all duration-50'>Use_AI</li>
            </ul>
        </nav>
    </>)
}

export default Navbar
