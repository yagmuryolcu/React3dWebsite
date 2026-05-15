import React from "react";

export default function Header(){
 return(
    <div className="absolute top-0 left-0 left-0 w-full flex items-center justify-between px-12 py-6 z-10 bg-[#0a0f1e]">
         <div className='text-white font-bold text-xl tracking-wider'>NEXUS</div>
          <nav className='flex items-center gap-8'>
        <a href='#' className='text-gray-400 hover:text-white transition-colors duration-300 text-m tracking-wide'>Hizmetler</a>
        <a href='#' className='text-gray-400 hover:text-white transition-colors duration-300 text-m tracking-wide'>Hakkımızda</a>
        <a href='#' className='text-gray-400 hover:text-white transition-colors duration-300 text-m tracking-wide'>Portfolyo</a>
        <a href='#' className='border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white text-m px-5 py-2 rounded-lg transition-all duration-300'>
          İletişim
        </a>
      </nav>

    </div>
 )
}