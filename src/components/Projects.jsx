const projects = [
  {
    title: 'GenAI Knowledge Assistant',
    description:
      'RAG-powered knowledge assistant for field engineers using LangChain, ChromaDB, FAISS, and HuggingFace embeddings. Reduced support resolution time by enabling semantic search over technical documentation.',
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
      'Multi-agent workflow orchestration system using LangGraph and AutoGen for autonomous task execution with Kubernetes deployment.',
    tech: ['LangGraph', 'AutoGen', 'GPT-4', 'Kubernetes', 'Docker', 'MLflow'],
    github: 'https://github.com/haripo9817-source/agentic-llm-pipeline',
    color: 'from-blue-500/10 to-blue-500/5',
    border: 'border-blue-500/20',
  },
  {
    title: 'Real-Time Anomaly Detection',
    description:
      'Serverless anomaly detection pipeline using AWS Lambda, Glue, PySpark, MLflow and SHAP for explainable AI.',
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
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`rounded-2xl p-6 bg-gradient-to-br ${project.color} border ${project.border}`}
            >
              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-white/10 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 transition"
              >
                View Repository →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
