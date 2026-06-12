const jobs = [
  {
    company: 'Cox Communications',
    role: 'Data Scientist',
    period: 'Jan 2023 – Present',
    location: 'Atlanta, GA',
    points: [
      'Built GenAI-powered knowledge assistant using LangChain, ChromaDB, FAISS, and HuggingFace embeddings — reduced field engineer support time by 40%',
      'Developed RAG-based GPT-4 chatbot with OpenAI embeddings and Streamlit UI, decreasing onboarding time by 30%',
      'Implemented agentic multi-workflow LLM pipelines using LangGraph and AutoGen, deployed via Kubernetes for scalable LLM operations',
      'Designed real-time anomaly detection pipeline using AWS Lambda and Glue for network activity, reducing investigation effort by 35%',
      'Built churn prediction and segmentation models using PySpark and MLflow with SHAP explainability',
      'Migrated legacy Hive pipelines to Snowflake, improving dashboard refresh performance by 60%',
    ]
  },
  {
    company: 'Nucleus Software',
    role: 'Data Scientist',
    period: 'Oct 2017 – Sep 2021',
    location: 'India',
    points: [
      'Built predictive ML models (SVM, Regression) for equipment failure detection, reducing downtime by 30%',
      'Built LSTM and ARIMA forecasting models for production trends and seismic data analysis',
      'Automated PDF extraction with NLTK for MTO generation, reducing manual effort by 40%',
      'Designed distributed Spark pipelines on Kubernetes processing 10M+ records',
      'Implemented classification models (Logistic Regression, Random Forest, XGBoost, SVM) for predictive analytics',
      'Performed dimensionality reduction using PCA, backward feature selection, and correlation analysis',
    ]
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-violet-400 text-sm font-medium mb-3 uppercase tracking-widest">Career</p>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-12">Work experience</h2>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10"></div>
          <div className="flex flex-col gap-12">
            {jobs.map((job, i) => (
              <div key={i} className="pl-8 relative">
                <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-violet-400 -translate-x-[3px]"></div>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-4">
                  <div>
                    <h3 className="text-lg font-medium text-white">{job.role}</h3>
                    <p className="text-violet-400 text-sm">{job.company} · {job.location}</p>
                  </div>
                  <span className="text-xs text-gray-500 bg-white/5 border border-white/10 px-3 py-1 rounded-full w-fit">{job.period}</span>
                </div>
                <ul className="flex flex-col gap-2">
                  {job.points.map((p, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-gray-400 leading-relaxed">
                      <span className="text-violet-400 mt-1.5 flex-shrink-0">→</span>{p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
