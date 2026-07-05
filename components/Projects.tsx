const projects=[
  {
    title:"Multi-Purpose Agriculture Robot",
    text:"An engineering automation project focused on practical farm assistance. Built around the idea of supporting repetitive agricultural tasks through low-cost automation, control logic, and mechanical integration, with a focus on embedded systems and applied problem solving."
  },
  {
    title:"Vegetable Production Planning Dashboard",
    text:"A dashboard concept for organizing vegetable production planning, crop schedules, and operational visibility in one system. The goal was to reduce planning friction, improve monitoring, and create a clearer structure for recurring agricultural operations using dashboard logic and automation thinking."
  },
  {
    title:"Portfolio Website",
    text:"A personal portfolio website designed and deployed to present my profile, projects, and professional direction across analytics, automation, and business systems. Built as a branding and digital presence project with a strong focus on clean structure, clarity, and presentation."
  }
];
export default function Projects(){
  return <section id='projects' className='wrap section'>
    <div className='mb-12'>
      <div className='text-sm uppercase tracking-[0.28em] text-accent2'>Selected Work</div>
      <h2 className='mt-3 text-3xl md:text-5xl font-semibold max-w-3xl'>Projects and systems I’ve built or explored.</h2>
    </div>
    <div className='grid gap-5'>
      {projects.map((p,i)=><div key={p.title} className='card p-8 md:p-10'>
        <div className='mb-4 text-sm text-accent'>0{i+1}</div>
        <h3 className='text-2xl md:text-3xl font-semibold'>{p.title}</h3>
        <p className='mt-4 max-w-4xl text-base md:text-lg leading-8 muted'>{p.text}</p>
      </div>)}
    </div>
  </section>
}