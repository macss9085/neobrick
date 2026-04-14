import Link from 'next/link'

const Navbar = () => {
  return (
    <div className='sticky top-0 z-10 h-[0px] flex justify-center w-[100%]'>
      <div className='w-[900px] max-lg:w-[90%] max-md:w-[95%] relative top-[75px] max-sm:top-[50px]'>
        <div className='bg-[#0D0D0D] border border-[#1f1f1f] px-10 py-4 max-sm:px-5 rounded-[48px] flex justify-between items-center'>
          {/* Logo / Brand */}
          <Link href="/" className='flex items-center gap-3'>
            <div className='w-8 h-8 rounded-full bg-[#00CFFF] flex items-center justify-center'>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="5" height="5" rx="1" fill="#0D0D0D"/>
                <rect x="9" y="2" width="5" height="5" rx="1" fill="#0D0D0D"/>
                <rect x="2" y="9" width="5" height="5" rx="1" fill="#0D0D0D"/>
                <rect x="9" y="9" width="5" height="5" rx="1" fill="#0D0D0D"/>
              </svg>
            </div>
            <span className='text-white font-montserrat font-bold text-[20px] max-sm:text-[16px] tracking-tight'>
              NeoBrick
            </span>
          </Link>

          {/* Nav links */}
          <div className='flex items-center gap-8 max-sm:hidden'>
            <Link href="#how-it-works" className='text-[#999] hover:text-white transition-colors duration-200 font-montserrat text-[14px] font-medium tracking-wide'>
              How It Works
            </Link>
            <Link href="#gallery" className='text-[#999] hover:text-white transition-colors duration-200 font-montserrat text-[14px] font-medium tracking-wide'>
              Gallery
            </Link>
            <Link href="#faq" className='text-[#999] hover:text-white transition-colors duration-200 font-montserrat text-[14px] font-medium tracking-wide'>
              FAQ
            </Link>
          </div>

          {/* CTA */}
          <Link
            href="#design"
            className='bg-[#00CFFF] text-[#0D0D0D] font-montserrat font-bold text-[14px] max-sm:text-[12px] px-5 py-2 rounded-full hover:bg-white transition-colors duration-200 tracking-wide'
          >
            Design Yours
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar
