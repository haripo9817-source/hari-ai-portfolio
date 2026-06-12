const projects = [
  {
    title: 'GenAI Knowledge Assistant',
    description: 'RAG-powered knowledge assistant for field engineers using LangChain, ChromaDB, FAISS, and HuggingFace embeddings. Reduced support resolution time by 40% by enabling semantic search over technical documentation.',
    tech: ['LangChain', 'FAISS', 'ChromaDB', 'HuggingFace', 'Python', 'AWS', 'Kubernetes'],
    color: 'from-violet-500/10 to-violet-500/5',
    border: 'border-violet-500/20',
  },
  {
    title: 'Agentic LLM Pipeline',
    description: 'Multi-agent workflow orchestration system using LangGraph and AutoGen for autonomous task execution. Deployed on Kubernetes for scalable, production-grade LLM operations with full observability.',
    tech: ['LangGraph', 'AutoGen', 'GPT-4', 'Kubernetes', 'Docker', 'MLflow'],
    color: 'from-blue-500/10 to-blue-500/5',
    border: 'border-blue-500/20',
  },
  {
    title: 'Real-Time Anomaly Detection',
    description: 'Serverless anomaly detection pipeline for network activity using AWS Lambda and Glue. Reduced incident investigation effort by 35% with automated alerting and SHAP-based explainability.',
    tech: ['AWS Lambda', 'AWS Glue', 'PySpark', 'MLflow', 'SHAP', 'Python', 'Snowflake'],
    color: 'from-green-500/10 to-green-500/5',
    border: 'border-green-500/20',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-5xl mx-auto">
        <p className="text-violet-400 text-sm font-medium mb-3 uppercase tracking-widest">Portfolio</p>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-12">Featured projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <div key={i} className={`bg-gradient-to-br ${p.color} border ${p.border} rounded-2xl p-6 flex flex-col gap-4 hover:scale-[1.02] transition-transform`}>
              <div>
                <h3 className="text-base font-medium text-white mb-2">{p.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{p.description}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {p.tech.map(t => (
                  <span key={t} className="text-xs bg-white/5 text-gray-400 px-2 py-0.5 rounded-md">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
