
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Header = () => {
  return (
    <header className='fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-primary/10'>
        <div className='container max-w-7xl mx-auto px-4 py-6'>
        <div className='flex items-center justify-between h-16'>
       {/* Logo  */}
       <Link href={"/"}>
       <div className='flex items-center gap-2 animated-fade-in'> 
        <Image 
        src={require('@/assets/flowx-logo.png')}
        alt="Flowx Logo"
        width={200}
        height={190}
        />
       </div>
       </Link>
        </div>
        </div>
    </header>
  )
}

export default Header