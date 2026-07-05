const projects=[
  ["AI-assisted dashboards","Built dashboard concepts and AI-assisted reporting workflows to improve visibility across operations, planning, and internal decision-making."],
  ["Finance & operations tracking","Tracked supplier payments, revenue, COGS, and production-related spending in a family-run manufacturing business, with Excel-based reporting support."],
  ["Automatic agricultural robot","Final-year engineering project focused on automation in agriculture using embedded systems, control logic, and mechanical problem solving."],
  ["Data & workflow systems","Used spreadsheets, structured reporting, and AI tools to simplify recurring business tasks and improve process clarity."]
];
export default function Projects(){
  return <section id='projects' className='wrap section'>
    <div className='mb-12'>
      <div className='text-sm uppercase tracking-[0.28em] text-accent2'>Selected Work</div>
      <h2 className='mt-3 text-3xl md:text-5xl font-semibold max-w-3xl'>Projects and work that reflect how I think and build.</h2>
    </div>
    <div className='grid gap-5 md:grid-cols-2'>
      {projects.map((p,i)=><div key={p[0]} className='card p-8'>
        <div className='mb-4 text-sm text-accent'>0{i+1}</div>
        <h3 className='text-2xl font-semibold'>{p[0]}</h3>
        <p className='mt-4 text-base md:text-lg leading-8 muted'>{p[1]}</p>
      </div>)}
    </div>
  </section>
}