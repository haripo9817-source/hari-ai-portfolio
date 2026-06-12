export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-violet-400 text-sm font-medium mb-3 uppercase tracking-widest">About me</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6 leading-tight">
              Building intelligent systems that scale
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              I'm a Data Scientist and GenAI Engineer based in Atlanta, GA with 10+ years of experience delivering AI-driven solutions across engineering and operational domains.
            </p>
            <p className="text-gray-400 leading-relaxed mb-6">
              I specialize in LLMs, RAG pipelines, agentic AI frameworks (LangChain, LangGraph, AutoGen), and production ML systems on AWS and Kubernetes. I bridge the gap between data science and engineering — building systems that don't just model well, but run reliably at scale.
            </p>
            <div className="flex flex-col gap-3">
              {[
                ['📍', 'Atlanta, GA'],
                ['📞', '678-391-3881'],
                ['✉️', 'haripo9817@gmail.com'],
                ['🎓', 'MS Computer Science — Auburn University at Montgomery'],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-start gap-3 text-sm text-gray-400">
                  <span>{icon}</span><span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { val: '10+', label: 'Years experience' },
              { val: '40%', label: 'Support time saved (GenAI)' },
              { val: '60%', label: 'Dashboard perf boost' },
              { val: '30%', label: 'Downtime reduction' },
            ].map(({ val, label }) => (
              <div key={label} className="bg-white/3 border border-white/8 rounded-2xl p-6 text-center">
                <div className="text-3xl font-semibold text-violet-400 mb-1">{val}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
