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
        I’m currently pursuing a Master’s in Business Management focused on Data Analytics & AI in Berlin. Before that, I studied Mechanical Engineering and worked across internships in railways, manufacturing, aerospace, and data science. More recently, I supported finance and operations workflows in a family-run business—covering supplier records, invoice-style tracking, revenue and cost monitoring, and Excel-based reporting. I’m most interested in roles where analytics, internal tooling, automation, and structured business systems can create real operational leverage.
      </div>
    </div>
  </section>
}