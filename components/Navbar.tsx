export default function Navbar(){
  return <header className='sticky top-0 z-50 border-b border-white/5 bg-bg/75 backdrop-blur-xl'>
    <div className='wrap flex items-center justify-between py-5'>
      <a href='#home' className='text-xl md:text-2xl font-semibold tracking-[0.18em]'>AFZAL SHAIK</a>
      <nav className='hidden md:flex items-center gap-8 text-sm'>
        <a href='#projects' className='muted hover:text-white'>Projects</a>
        <a href='#about' className='muted hover:text-white'>About</a>
        <a href='mailto:afzalshaik3936@gmail.com' className='muted hover:text-white'>Contact</a>
        <a href='/Afzal_Shaik_Resume.pdf' className='rounded-full border border-white/10 px-4 py-2 hover:bg-white/5'>Resume</a>
      </nav>
    </div>
  </header>
}