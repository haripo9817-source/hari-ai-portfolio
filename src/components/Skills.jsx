const categories = [
  { title: 'GenAI & LLMs', items: ['GPT-4', 'BERT', 'LLaMA', 'LangChain', 'LangGraph', 'AutoGen', 'CrewAI', 'RAG', 'FAISS', 'ChromaDB'] },
  { title: 'ML & Deep Learning', items: ['XGBoost', 'Random Forest', 'LSTM', 'CNN', 'ARIMA', 'Scikit-learn', 'TensorFlow', 'PyTorch'] },
  { title: 'Python & Data Stack', items: ['Python', 'Pandas', 'NumPy', 'PySpark', 'SQL', 'Streamlit', 'Flask', 'MLflow'] },
  { title: 'Cloud & MLOps', items: ['AWS SageMaker', 'AWS Glue', 'AWS Lambda', 'S3', 'ECS', 'EKS', 'Docker', 'Kubernetes'] },
  { title: 'Data & ETL', items: ['Snowflake', 'Databricks', 'Airflow', 'dbt', 'Informatica', 'Talend', 'ADF', 'SSIS'] },
  { title: 'Visualization & BI', items: ['Tableau', 'Power BI', 'Oracle', 'PostgreSQL', 'SQL Server', 'MySQL'] },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-5xl mx-auto">
        <p className="text-violet-400 text-sm font-medium mb-3 uppercase tracking-widest">Tech stack</p>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-12">What I work with</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map(cat => (
            <div key={cat.title} className="bg-white/3 border border-white/8 rounded-2xl p-6">
              <h3 className="text-sm font-medium text-gray-300 mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map(item => (
                  <span key={item} className="text-xs bg-white/5 border border-white/10 text-gray-400 px-3 py-1 rounded-full">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
