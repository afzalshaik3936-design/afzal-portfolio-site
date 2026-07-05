export default function About(){
  return <section id='about' className='wrap section'>
    <div className='grid gap-5 lg:grid-cols-[0.95fr_1.05fr]'>
      <div className='card p-8 md:p-10'>
        <div className='text-sm uppercase tracking-[0.28em] text-accent'>About</div>
        <h2 className='mt-4 text-3xl md:text-5xl font-semibold leading-tight'>
          A hybrid background across engineering, finance-support workflows, operations, analytics, and AI-assisted execution.
        </h2>
      </div>
      <div className='card p-8 md:p-10 text-base md:text-lg leading-8 muted'>
        I’m Afzal Shaik, a Master’s student in Business Management focused on Data Analytics & AI at Steinbeis University in Berlin. My background combines mechanical engineering, internships across manufacturing and rail operations, and hands-on experience supporting finance and operations workflows in a family-run manufacturing business. I’m especially interested in work that sits between business and execution — dashboards, reporting systems, workflow automation, and practical AI-assisted tools that make operations clearer and more efficient.
      </div>
    </div>
  </section>
}