export default function Contact(){
  return <section id='contact' className='wrap pt-8 pb-20 md:pb-24'>
    <div className='card p-8 md:p-10'>
      <div className='grid gap-8 md:grid-cols-[1fr_auto] md:items-end'>
        <div>
          <div className='text-sm uppercase tracking-[0.28em] text-accent2'>Contact</div>
          <h2 className='mt-3 text-3xl md:text-5xl font-semibold'>Open to working student and internship opportunities.</h2>
          <p className='mt-4 max-w-2xl muted text-base md:text-lg leading-8'>If you’re hiring for analytics, automation, operations, or business systems work, I’d be happy to connect.</p>
        </div>
        <a href='mailto:afzalshaik3936@gmail.com' className='rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950'>afzalshaik3936@gmail.com</a>
      </div>
    </div>
  </section>
}