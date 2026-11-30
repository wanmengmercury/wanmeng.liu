PROFESSIONAL EXPERIENCE
Blue Cross Blue Shield Association                                                 	                        July 2022 - Present
Senior Data Scientist, GenAI                                                                                                                                                   Chicago, IL
Multi-Agent Provider Analytics and Savings Modeling
Designed and deployed a multi-agent GenAI system that routes each question to a RAG, text-to-SQL, or savings modeling agent, with prompt optimization (91% routing accuracy).
Migrated the entire system from AWS (Bedrock + S3) to Snowflake (Cortex + Container Services) to meet client environment requirements, and rebuilt the frontend on Streamlit-in-Snowflake with streaming results and persistent chat history that lets users reopen and continue past analyses.
Architected the text-to-SQL subagent as composable clause-level tools rather than end-to-end generation, enforcing business and database logic at composition time and integrating choropleth visualization for geographic queries.
Built a GEPA-based tuning pipeline scored on SQL cosine similarity, compressing the prompt-tuning cycle from weeks to days; bootstrapped training data from 20 seed examples per tool by using the current best prompt to generate candidates for human labeling.
Extended the text-to-SQL evaluation framework with a composite metric scoring the LLM judge on both grade correctness and reasoning alignment with ground truth.
Led design and delivery of a scenario modeling agent that estimates savings from shifting care to lower-cost nearby providers for any employer or plan as a self-serve conversation; the LLM plans and explains, while all savings math runs in deterministic, tested tools, so every figure is traceable to source data.
Built a repeated-run evaluation scorecard for the scenario modeling agent (arithmetic reconciliation, tool-call and argument consistency) to A/B test agent designs and select the production model, choosing Claude Opus 4.8 over the newer Opus 5 for more consistent tool use (62% vs. 38% identical across runs) and faster turns (20s vs. 35s median).
Hardened the agent for production: traced intermittent API failures to broken conversation state using turn-level failure logging, and moved provider matching into Snowflake (23M to 175K rows returned) to end out-of-memory failures.
Drove 88% user acceptance across 25 pilot users and lifted SQL accuracy from 22% to 83%.
Rolled out to production across 18 BCBS plans: 140+ plan users submitted for access, 50+ enabled to date.
Sepsis Billing Fraud Analysis
Led exploratory data analysis to identify trends in sepsis and pneumonia admissions and assessed data quality analysis on the claims data to determine if we have sufficient hospitals and admissions with the clinical traits required for the study population
Partnered with physicians to refine the clinical rules that can be used to detect fraud on sepsis admission claims. 
Designed and built a data processing pipeline to create an event table, which captured the daily clinical events during sepsis admissions for thousands of patients.
Engineered an unsupervised clustering pipeline on the event table. Generated vector embeddings via batch processing and applied K-Means to surface distinct sepsis admission archetypes. Summarized each labeled cluster using an LLM call by inputting the pre-embedding event sequences from patients in that cluster and prompting the LLM to describe the prevalence of lab tests, antibiotic usage, and vasopressor usage.
Improved the relevance and accuracy of LLM-generated summary by token optimization, few-shot prompting, and iterative feedback from physicians.
Results of the analysis were independently validated by insurers, who later recovered $1.8 million in claim payments. 
Claims Analytics Text-to-SQL Agent
Owned the organization's first GenAI agent from design through production, setting the pattern later GenAI projects followed: a text-to-SQL agent that answers plain-English questions about a 15-table claims database, replacing analyst requests for ~10 power users.
Designed the agent as an orchestrated workflow of tools and subagents, with few-shot examples that keep generated SQL consistent with business and database rules, a query corrector, and access-control guardrails that check every query before it runs.
Built an automated evaluation framework with a hand-labeled ground-truth test set and an LLM judge, plus a dashboard tracking accuracy, consistency, latency, and user feedback; the agent reached 85% accuracy and 90% consistency.
Reduced response time from 65s to 20s by parallelizing independent steps, trimming prompt tokens, and making fewer ReAct subagent and LLM calls.
Deployed the agent as a FastAPI service on EC2 with a Streamlit frontend for login, authentication, and sessions, and worked with DevOps to promote it through higher environments to production.

Georgia Institute of Technology                                                                                                                           	       Aug. 2021 - July 2022
Graduate Assistant, Health Analytics Group, H. Milton Stewart School of Industrial and Systems Engineering                   Atlanta, GA  
Developed a data-processing algorithm that reduced the runtime of clinical data processing from 31 days to 4 hours
Applied regression analysis and two-sample statistical tests to study costs and variations in mental health treatment for children from different socioeconomic backgrounds in Southeastern United States
Extracted 500 millions of rows of Medicaid claims data with SQL from the Centers for Medicare and Medicaid Services (CMS) for 50 U.S. states to discover patterns in the utilization of psychotherapy services for Medicaid-insured children 
Improved the efficiency of data extraction process by 200% through testing and performance evaluation 

SELECTED PROJECTS
   DICOM Series Preparation Tool for 3D Cardiac Modeling (Tool: Python, Javascript)                         		      March 2025 - Present 
														   Cincinnati, OH
Partnered with physicians at Cincinnati Children's Hospital Heart Institute to eliminate a manual DICOM preparation bottleneck in their 3D cardiac modeling workflow, translating clinical requirements into a Windows Desktop application that reduced per-case processing time from 1–2 hours to under 5 seconds across batches of 200–600 files.
Designed a flexible ingestion pipeline that accepts DICOM, JPG, or video inputs, normalizes them to DICOM, and propagates metadata (study, modality, institution, patient info) from a reference file while assigning new series and instance identifiers, producing Picture Archiving and Communication System (PACS)-ready outputs that link directly to existing patient studies.
Deployed the app to the local machines of the physicians at the Heart Institute, where it is in daily clinical use.
   CDC Covid-19 Spread Simulation (Tool: Python, R)                                                                   		     Jan. 2022 - April 2022
														        Atlanta, GA
Launched an interactive web dashboard supported by a simulation model with R shiny to visualize Covid-19 cumulative and daily case predictions in K-12 schools in Georgia to help Georgia DPH and school decision-makers adjust Covid-19 policy in schools
Collaborating with Georgia Department of Public health (DPH) to simulate the spread of Covid-19 Omicron Variant in K-12 school settings 
Validating Covid-19 simulation model by assessing the prediction accuracy of the model with data from Georgia public schools in the city, suburb, and rural areas