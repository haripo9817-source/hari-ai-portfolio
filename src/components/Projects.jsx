const projects = [
  {
    title: 'GenAI Knowledge Assistant',
    description:
      'RAG-powered knowledge assistant for field engineers using LangChain, ChromaDB, FAISS, and HuggingFace embeddings. Reduced support resolution time by 40% by enabling semantic search over technical documentation.',
    tech: [
      'LangChain',
      'FAISS',
      'ChromaDB',
      'HuggingFace',
      'Python',
      'AWS',
      'Kubernetes',
    ],
    github: 'https://github.com/haripo9817-source/genai-knowledge-assistant',
    color: 'from-violet-500/10 to-violet-500/5',
    border: 'border-violet-500/20',
  },
  {
    title: 'Agentic LLM Pipeline',
    description:
      'Multi-agent workflow orchestration system using LangGraph and AutoGen for autonomous task execution. Deployed on Kubernetes for scalable, production-grade LLM operations with full observability.',
    tech: [
      'LangGraph',
      'AutoGen',
      'GPT-4',
      'Kubernetes',
      'Docker',
      'MLflow',
    ],
    github: 'https://github.com/haripo9817-source/agentic-llm-pipeline',
    color: 'from-blue-500/10 to-blue-500/5',
    border: 'border-blue-500/20',
  },
  {
    title: 'Real-Time Anomaly Detection',
    description:
      'Serverless anomaly detection pipeline for network activity using AWS Lambda and Glue. Reduced incident investigation effort by 35% with automated alerting and SHAP-based explainability.',
    tech: [
      'AWS Lambda',
      'AWS Glue',
      'PySpark',
      'MLflow',
      'SHAP',
      'Python',
      'Snowflake',
    ],
    github: 'https://github.com/haripo9817-source/realtime-anomaly-detection',
    color: 'from-emerald-500/10 to-emerald-500/5',
    border: 'border-emerald-500/20',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-violet-400 uppercase tracking-widest text-sm mb-4">
            Portfolio
          </p>

          <h2 className="text-5xl font-bold text-white">
            Featured projects
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`block rounded-3xl p-8 bg-gradient-to-br ${project.color} border ${project.border} hover:scale-105 transition duration-300 cursor-pointer`}
            >
              <h3 className="text-3xl font-bold text-white mb-5">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-9 mb-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-lg bg-white/10 text-gray-300 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
