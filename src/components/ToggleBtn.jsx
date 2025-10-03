import React, { useEffect } from 'react'
import assets from '../assets/assets'

const ToggleBtn = ({theme, setTheme}) => {

  useEffect(()=>{
    if(theme === 'dark'){
      document.documentElement.classList.add('dark')
    }
    else{
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme',theme)
  },[theme]);

  useEffect(()=>{
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(theme || (prefersDarkMode? 'dark':'light'))
  },[])

  return (
    <>
        <button>
            {theme === 'dark'?(
                <img className='size-8.5 p-1.5 border border-gray-500 rounded-full' src={assets.sun_icon} onClick={()=> setTheme('light')} alt="" />
            ) :(
                <img className='size-8.5 p-1.5 border border-gray-500 rounded-full' src={assets.moon_icon} onClick={()=> setTheme('dark')} alt="" />
            )}
        </button>
    </>
  )
}

export default ToggleBtn