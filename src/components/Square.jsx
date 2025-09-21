import React from 'react'
import {motion} from 'framer-motion'

const Square = ({value ,onClick}) => {


  return (
    
    <motion.button
     className='w-[90px] h-[90px] bg-[#1E293B] text-4xl flex items-center justify-center  ' 
    onClick={onClick}
    whileTap={{scale:0.8}}>
    {value}

    </motion.button>
  )
}

export default Square