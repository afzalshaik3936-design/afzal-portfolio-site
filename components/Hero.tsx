export default function Hero(){
  return <section id='home' className='wrap section'>
    <div className='grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]'>
      <div className='card p-4'>
        <img src='/profile.jpg' alt='Afzal Shaik' className='h-[430px] md:h-[640px] w-full rounded-[24px] object-cover object-top'/>
      </div>
      <div>
        <div className='text-sm uppercase tracking-[0.28em] text-accent'>Portfolio</div>
        <h1 className='mt-4 text-6xl md:text-[7rem] font-semibold leading-[0.92] tracking-tight'>Afzal<br/>Shaik</h1>
        <p className='mt-7 max-w-2xl text-xl md:text-2xl leading-9 text-slate-200'>
          Business Management (Data Analytics & AI) student building AI automation, dashboards, and structured business systems.
        </p>
        <p className='mt-5 max-w-2xl text-base md:text-lg leading-8 muted'>
          My background combines mechanical engineering, finance and operations support in a manufacturing business, internships in rail and aerospace environments, and hands-on work with reporting, dashboards, and AI-assisted workflow design.
        </p>
        <div className='mt-8 flex flex-wrap gap-3'>
          <a href='mailto:afzalshaik3936@gmail.com' className='rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950'>Get in touch</a>
          <a href='https://github.com/afzalshaik3936-design' target='_blank' className='rounded-full border border-white/10 px-6 py-3 text-sm font-semibold hover:bg-white/5'>GitHub</a>
          <a href='https://linkedin.com/in/afzal-shaik-243983227' target='_blank' className='rounded-full border border-white/10 px-6 py-3 text-sm font-semibold hover:bg-white/5'>LinkedIn</a>
        </div>
      </div>
    </div>
  </section>
}