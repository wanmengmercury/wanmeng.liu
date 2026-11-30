import { useEffect } from 'react'

export default function CV() {
  useEffect(() => {
    document.title = 'CV — Wanmeng Liu'
  }, [])

  return (
    <div className="cv-page">
      <div className="cv-top">
        <h1 className="cv-top-name">Wanmeng<br />Liu</h1>
        <div className="cv-top-contact">
          
        </div>
      </div>

      <hr className="cv-divider" />

      <div className="cv-body">

        {/* Column 1: Professional Experience + Selected Projects + Technical Writing */}
        <div className="cv-col">
          <h2 className="cv-col-title">Professional Experience</h2>

          <div className="cv-entry">
            <div className="cv-entry-title-row">
              <div className="cv-bullet" />
              <h3 className="cv-entry-title">Blue Cross Blue Shield Association</h3>
            </div>
            <p className="cv-entry-subtitle">via Blue Health Intelligence · Chicago, IL (Hybrid)</p>

            <div style={{ marginBottom: 'var(--s-6)' }}>
              <div className="cv-entry-header">
                <p className="cv-entry-role">Senior Data Scientist</p>
                <span className="cv-entry-date">April 2026 – Present</span>
              </div>
              <div className="cv-entry-header">
                <p className="cv-entry-role">Data Scientist</p>
                <span className="cv-entry-date">Nov 2024 – March 2026</span>
              </div>
              <div className="cv-entry-header">
                <p className="cv-entry-role">Associate Data Scientist</p>
                <span className="cv-entry-date">July 2022 – Oct 2024</span>
              </div>

              <p className="cv-project-label">Multi-Agent Provider Analytics and Savings Modeling</p>
              <ul className="cv-entry-list">
                <li>Designed and deployed a multi-agent GenAI system that routes each question to a RAG, text-to-SQL, or savings modeling agent, with prompt optimization (91% routing accuracy).</li>
                <li>Migrated the entire system from AWS (Bedrock + S3) to Snowflake (Cortex + Container Services) to meet client environment requirements, and rebuilt the frontend on Streamlit-in-Snowflake with streaming results and persistent chat history that lets users reopen and continue past analyses.</li>
                <li>Architected the text-to-SQL subagent as composable clause-level tools rather than end-to-end generation, enforcing business and database logic at composition time and integrating choropleth visualization for geographic queries.</li>
                <li>Built a GEPA-based tuning pipeline scored on SQL cosine similarity, compressing the prompt-tuning cycle from weeks to days; bootstrapped training data from 20 seed examples per tool by using the current best prompt to generate candidates for human labeling.</li>
                <li>Extended the text-to-SQL evaluation framework with a composite metric scoring the LLM judge on both grade correctness and reasoning alignment with ground truth.</li>
                <li>Led design and delivery of a scenario modeling agent that estimates savings from shifting care to lower-cost nearby providers for any employer or plan as a self-serve conversation; the LLM plans and explains, while all savings math runs in deterministic, tested tools, so every figure is traceable to source data.</li>
                <li>Built a repeated-run evaluation scorecard for the scenario modeling agent (arithmetic reconciliation, tool-call and argument consistency) to A/B test agent designs and select the production model, choosing Claude Opus 4.8 over the newer Opus 5 for more consistent tool use (62% vs. 38% identical across runs) and faster turns (20s vs. 35s median).</li>
                <li>Hardened the agent for production: traced intermittent API failures to broken conversation state using turn-level failure logging, and moved provider matching into Snowflake (23M to 175K rows returned) to end out-of-memory failures.</li>
                <li>Drove 88% user acceptance across 25 pilot users and lifted SQL accuracy from 22% to 83%.</li>
                <li>Rolled out to production across 18 BCBS plans: 140+ plan users submitted for access, 50+ enabled to date.</li>
              </ul>

              <p className="cv-project-label">Sepsis Billing Fraud Analysis</p>
              <ul className="cv-entry-list">
                <li>Led exploratory data analysis to identify trends in sepsis and pneumonia admissions and assessed data quality analysis on the claims data to determine if we have sufficient hospitals and admissions with the clinical traits required for the study population.</li>
                <li>Partnered with physicians to refine the clinical rules that can be used to detect fraud on sepsis admission claims.</li>
                <li>Designed and built a data processing pipeline to create an event table, which captured the daily clinical events during sepsis admissions for thousands of patients.</li>
                <li>Engineered an unsupervised clustering pipeline on the event table. Generated vector embeddings via batch processing and applied K-Means to surface distinct sepsis admission archetypes. Summarized each labeled cluster using an LLM call by inputting the pre-embedding event sequences from patients in that cluster and prompting the LLM to describe the prevalence of lab tests, antibiotic usage, and vasopressor usage.</li>
                <li>Improved the relevance and accuracy of LLM-generated summary by token optimization, few-shot prompting, and iterative feedback from physicians.</li>
                <li>Results of the analysis were independently validated by insurers, who later recovered $1.8 million in claim payments.</li>
              </ul>

              <p className="cv-project-label">Claims Analytics Text-to-SQL Agent</p>
              <ul className="cv-entry-list">
                <li>Owned the organization's first GenAI agent from design through production, setting the pattern later GenAI projects followed: a text-to-SQL agent that answers plain-English questions about a 15-table claims database, replacing analyst requests for ~10 power users.</li>
                <li>Designed the agent as an orchestrated workflow of tools and subagents, with few-shot examples that keep generated SQL consistent with business and database rules, a query corrector, and access-control guardrails that check every query before it runs.</li>
                <li>Built an automated evaluation framework with a hand-labeled ground-truth test set and an LLM judge, plus a dashboard tracking accuracy, consistency, latency, and user feedback; the agent reached 85% accuracy and 90% consistency.</li>
                <li>Reduced response time from 65s to 20s by parallelizing independent steps, trimming prompt tokens, and making fewer ReAct subagent and LLM calls.</li>
                <li>Deployed the agent as a FastAPI service on EC2 with a Streamlit frontend for login, authentication, and sessions, and worked with DevOps to promote it through higher environments to production.</li>
              </ul>
            </div>
          </div>

          <div className="cv-entry">
            <div className="cv-entry-title-row">
              <div className="cv-bullet" />
              <h3 className="cv-entry-title">Georgia Institute of Technology</h3>
            </div>
            <p className="cv-entry-subtitle">Atlanta, GA</p>
            <div className="cv-entry-header">
              <p className="cv-entry-role">Graduate Assistant, Health Analytics Group</p>
              <span className="cv-entry-date">Aug 2021 – July 2022</span>
            </div>
            <p className="cv-project-label">Pediatric Mental Health Treatment</p>
            <ul className="cv-entry-list">
              <li>Developed a data-processing algorithm that reduced the runtime of clinical data processing from 31 days to 4 hours.</li>
              <li>Applied regression analysis and two-sample statistical tests to study costs and variations in mental health treatment for children from different socioeconomic backgrounds in Southeastern United States.</li>
              <li>Extracted 500 million rows of Medicaid claims data with SQL from the Centers for Medicare and Medicaid Services (CMS) for 50 U.S. states to discover patterns in the utilization of psychotherapy services for Medicaid-insured children.</li>
              <li>Improved the efficiency of data extraction process by 200% through testing and performance evaluation.</li>
            </ul>
          </div>

          <h2 className="cv-col-title">Selected Projects</h2>

          <div className="cv-entry">
            <div className="cv-entry-title-row">
              <div className="cv-bullet" />
              <h3 className="cv-entry-title">DICOM Series Preparation Tool for 3D Cardiac Modeling</h3>
            </div>
            <p className="cv-entry-subtitle">Python, JavaScript · March 2025 – Present</p>
            <ul className="cv-entry-list">
              <li>Partnered with physicians at Cincinnati Children's Hospital Heart Institute to eliminate a manual DICOM preparation bottleneck in their 3D cardiac modeling workflow, translating clinical requirements into a Windows Desktop application that reduced per-case processing time from 1–2 hours to under 5 seconds across batches of 200–600 files.</li>
              <li>Designed a flexible ingestion pipeline that accepts DICOM, JPG, or video inputs, normalizes them to DICOM, and propagates metadata (study, modality, institution, patient info) from a reference file while assigning new series and instance identifiers, producing Picture Archiving and Communication System (PACS)-ready outputs that link directly to existing patient studies.</li>
              <li>Deployed the app to the local machines of the physicians at the Heart Institute, where it is in daily clinical use.</li>
            </ul>
          </div>

          <div className="cv-entry">
            <div className="cv-entry-title-row">
              <div className="cv-bullet" />
              <h3 className="cv-entry-title">CDC Covid-19 Spread Simulation</h3>
            </div>
            <p className="cv-entry-subtitle">Python, R · Jan 2022 – April 2022</p>
            <ul className="cv-entry-list">
              <li>Launched an interactive web dashboard supported by a simulation model with R Shiny to visualize Covid-19 cumulative and daily case predictions in K-12 schools in Georgia to help Georgia DPH and school decision-makers adjust Covid-19 policy in schools.</li>
              <li>Collaborated with Georgia Department of Public Health (DPH) to simulate the spread of Covid-19 Omicron Variant in K-12 school settings.</li>
              <li>Validated Covid-19 simulation model by assessing the prediction accuracy of the model with data from Georgia public schools in the city, suburb, and rural areas.</li>
            </ul>
          </div>

          <h2 className="cv-col-title">Technical Writing</h2>
          <ul className="cv-entry-list">
            <li>The LLM Isn't the Assembly Line (Dec 2025)</li>
            <li>There Are No Shortcuts to Production AI Systems (Sep 2025)</li>
            <li>From "Vibe Checking" to Systematic Agent Evaluation (Jun 2025)</li>
          </ul>
        </div>

        {/* Column 2: Education + Technical Skills + Publications */}
        <div className="cv-col">
          <h2 className="cv-col-title">Education</h2>

          <div className="cv-entry">
            <h3 className="cv-entry-title">Georgia Institute of Technology</h3>
            <p className="cv-entry-subtitle">M.S. Health Systems</p>
            <p className="cv-entry-subtitle">GPA 3.8/4.0 · Jan 2021 – May 2022</p>
          </div>

          <div className="cv-entry">
            <h3 className="cv-entry-title">George Washington University</h3>
            <p className="cv-entry-subtitle">B.A. International Affairs</p>
            <p className="cv-entry-subtitle">GPA 3.56/4.0 · Cum Laude · Sep 2017 – Dec 2019</p>
          </div>

          <h2 className="cv-col-title">Technical Skills</h2>

          <div className="cv-entry">
            <p className="cv-skill-category">Programming</p>
            <p className="cv-skill-list">Python · PySpark · SQL · Langchain · DSPy</p>
          </div>

          <div className="cv-entry">
            <p className="cv-skill-category">Agent Orchestration</p>
            <p className="cv-skill-list">Multi-agent Architecture · RAG · LLM Judge · Session & Memory Management · Tool Design · Prompt Optimization (GEPA)</p>
          </div>

          <div className="cv-entry">
            <p className="cv-skill-category">Engineering</p>
            <p className="cv-skill-list">Snowflake Vector Databases · Bedrock Knowledge Base · ETL Pipelines · FastAPI · Snowflake Cortex (LLM, Search, Embeddings)</p>
          </div>

          <h2 className="cv-col-title">Publications</h2>
          <div className="cv-entry">
            <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
              <strong>Liu, W.</strong>, Xie, Y., Vinson, S. et al. Prevalence of diagnosed mental health conditions among US children with public and commercial insurance. <em>BMC Public Health</em> 25, 4050 (2025).{' '}
              <a href="https://doi.org/10.1186/s12889-025-25422-0" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-muted)' }}>
                doi.org/10.1186/s12889-025-25422-0
              </a>
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}
