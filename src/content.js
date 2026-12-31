// Add confirmed entries here. Drafts never appear in production.
export const profile = {
  // `hidden: true` keeps an entry here but leaves it off the site; delete the flag to restore it.
  news: [
    { date: '12/2026', text: 'Verified, But Is It True? has been accepted to Findings of AAMAS 2027.' },
    { date: '09/2026', text: 'Received the Odon Vallet Scholarship 2026.', highlight: true },
    { date: '08/2026', text: 'Entity-Constrained CBCT Retrieval has been accepted at MICCAIW 2026 (ODIN Workshop).' },
    { date: '06/2026', text: 'G-MORDA, my first first-author paper, has been accepted at KES 2026.' },
  ],
  // Title links open on hover/click; `hiddenUrl` keeps a link without showing it (rename to `url` to restore); `fullAuthors` keeps the complete list when `authors` is shortened; `image` is a real figure, `art` is the drawn fallback in PaperArt.jsx.
  // `venue` spells the conference out in full. `ranks` holds the conference's rank ({ list, rank }), shown as colored tags; the first one (CORE) sets the color; `track` (Findings, Workshop) and `format` (Oral) are tags too.
  // Checked 2026-12-23 on portal.core.edu.au (ICORE2026) and ccf.org.cn. KES and PACLIC are not on the CCF list; KSE is on neither list, so it has no `ranks`.
  publications: [
    { topic: 'Trustworthy Multi-Agent LLM Reasoning', title: 'Verified, But Is It True? Budgeted Fallible Verification in Multi-Agent LLM Reasoning', authors: 'Phat Bui*, Thai Nguyen*, Kha Dang, Thien Dao, Thanh Le (*co-first authors)', venue: 'International Conference on Autonomous Agents and Multiagent Systems', track: 'Findings', ranks: [{ list: 'CORE', rank: 'A' }, { list: 'CCF', rank: 'B' }], badge: 'AAMAS 2027 Findings', image: '/assets/papers/verified-but-is-it-true.png' },
    { topic: 'Medical Imaging & Retrieval', title: 'Entity-Constrained CBCT Retrieval for Low-Resource Dental Record Completion', authors: 'Nhi Ngoc-Yen Nguyen*, Thai Nguyen*, et al. (*co-first authors)', fullAuthors: 'Nhi Ngoc-Yen Nguyen*, Thai Nguyen*, Kiet Huynh, Huy-Hieu Pham', venue: 'International Conference on Medical Image Computing and Computer-Assisted Intervention', track: 'Workshop', format: 'Oral', ranks: [{ list: 'CORE', rank: 'A' }, { list: 'CCF', rank: 'B' }], distinction: 'First Place, MICCAI STSR Challenge', badge: 'MICCAIW 2026', art: 'cbct', image: '/assets/papers/cbct-retrieval.png' },
    { topic: 'Vision-Language Learning', title: 'G-MORDA: Graph-guided Compression with Locally Distinct Selection for Efficient VideoLLM Reasoning', url: 'https://www.sciencedirect.com/science/article/pii/S1877050926033302', authors: 'Thai Nguyen, Thanh Long Tran, Thanh Le', venue: 'International Conference on Knowledge-Based and Intelligent Information and Engineering Systems', ranks: [{ list: 'CORE', rank: 'B' }], badge: 'KES 2026', art: 'gmorda', image: '/assets/papers/g-morda.png' },
    { topic: 'Vision-Language Learning', title: 'KWordinaryVQA: A Keyword-Driven Generative Visual Question Answering System for Culinary Exploration', url: 'https://aclanthology.org/2025.paclic-1.31/', authors: 'Huy Trieu, Thanh Thai Nguyen, Thanh Nghia Vo, Thinh Vuong Vo, Thanh Tu Dang, Tung Le', venue: 'Pacific Asia Conference on Language, Information and Computation', ranks: [{ list: 'CORE', rank: 'C' }], badge: 'PACLIC 2025', art: 'kwordinaryvqa', image: '/assets/papers/kwordinaryvqa.png' },
    { topic: 'Information Retrieval & NLP', title: 'Flame Reavers@ALQAC 2025: Integrating Learned Rankers and LLM Reasoning in a Dynamic Hybrid Architecture for Legal Retrieval', url: 'https://kse2025.kse-conferences.org/wp-content/uploads/sites/10/2025/10/kse-2025-proceedings.pdf', authors: 'Huy Trieu, Dang-Phuong-Nam Doan, Anh-Kiet Nguyen, Thanh-Thai Nguyen, Thanh-Nghia Vo, Tung Le, Huy Tien Nguyen', venue: 'International Conference on Knowledge and Systems Engineering', distinction: 'First Place, ALQAC 2025 Retrieval Task', badge: 'KSE 2025', art: 'flamereavers', image: '/assets/papers/flame-reavers.png' },
  ],
  experience: [
    { period: '11/2026 - Present', role: 'Research Assistant', organization: 'Center for Environmental Intelligence (CEI), VinUniversity', arrangement: 'Prof. Kok-Seng Wong' },
    { period: '05/2026 - 11/2026', role: 'Research Assistant', organization: 'VinUni-Illinois Smart Health Center (VISHC)', arrangement: 'Remote · Prof. Kok-Seng Wong', description: 'Research on LoRA adaptation for vision-language-action (VLA) models and robot learning.' },
    { period: '05/2025 - 05/2026', role: 'Undergraduate Student Researcher', organization: 'University of Science, VNU-HCM', arrangement: 'Part-time', description: ['Advisor: Dr. Thanh Le (HCMUS).', 'Topics: efficient deep learning, knowledge graphs, and graph learning.', 'Thesis: Optimizing large vision-language models for efficient video reasoning via visual token compression.'] },
  ],
  education: [
    { period: '10/2022 - 10/2026', institution: 'University of Science, VNU-HCM', note: 'The leading university for Information Technology in Southern Vietnam, and among the top universities in Vietnam for IT, computer science and AI.', degree: 'Bachelor’s degree in Information Technology - High Distinction', details: ['GPA 9.06/10 (3.81/4.0).', 'Top 5% of the Faculty of Information Technology by GPA.', 'Salutatorian of the Data Science major.', 'Scholarship for Excellent Students, awarded to the top 5% of students in the Faculty of Information Technology by GPA.', 'Dean’s List for Academic Year 2024-2025, with the highest GPA on the list.', 'Odon Vallet Scholarship 2026.'] },
    { period: '2019 - 2022', institution: 'Nguyen Quang Dieu High School for the Gifted', degree: 'High School Diploma · Chemistry', details: ['Traditional Flag for Academic Excellence (sole awardee).', 'Third Prize, Vietnam National Chemistry Olympiad.'] },
  ],
  // Project titles link to their public repositories.
  projects: [
    { icon: 'database', image: '/assets/projects/vector-db-benchmark.svg', period: '06/2025 - 08/2025', role: 'Vector Database Benchmarking', organization: 'Big Data', description: 'Compared database architectures and indexing methods using VectorDBBench, with SIFT, GIST, and Wikipedia embeddings at 100K-10M vectors. Evaluated throughput, p99 latency, and filtered search for RAG and semantic retrieval.' },
    { icon: 'game', image: '/assets/projects/vcs-arena-dashboard.jpg', period: '04/2025 - 05/2025', role: 'VCS Arena Analysis: League of Legends Data Visualization', url: 'https://github.com/Banhmikepthit0105/VCSArenaAnalysis', organization: 'Data visualization · Esports analytics', description: 'Crawled player and champion statistics from the Vietnam Championship Series (VCS, 2018-2024) and cleaned them into analysis-ready tables. Built a Flask dashboard where users describe a chart in natural language and DeepSeek generates the Plotly visualization.' },
    { icon: 'scroll', image: '/assets/projects/sino-nom-ocr.png', period: '11/2024 - 01/2025', role: 'Historical Sino-Nom / Chinese OCR Alignment', url: 'https://github.com/Banhmikepthit0105/BuildingParallelCorpus_for_SinoNom', organization: 'Natural language processing · Digital humanities', description: 'Developed an end-to-end pipeline for scanned historical texts, covering crawling, OCR, character-level alignment, and Sino-Nom to Vietnamese Machine Translation. Aligned more than 22,000 lines and 330,000 characters using string matching and parallel processing.' },
    { icon: 'game', image: '/assets/projects/epl-stats.png', period: '10/2024 - 01/2025', role: 'EPL Stats: Premier League Analysis and Match Prediction', url: 'https://github.com/Banhmikepthit0105/FootballMatch-Analysis.Prediction', organization: 'Data science · Sports analytics', description: 'Crawled ten Premier League seasons (2014/15 to 2023/24) of match, team and ranking data from Transfermarkt. Analyzed how market value, squad age, home advantage, formations and set pieces relate to results, then predicted match outcomes and final ranking groups with Random Forest, XGBoost, SVM and MLP.' },
  ],
  languages: [
    { name: 'Vietnamese', level: 'Native' },
    { name: 'English', level: 'Professional working proficiency · TOEIC 830' },
    { name: 'Chinese', level: 'Currently learning' },
  ],
  // Dates use MM/YYYY and appear at the right of each award.
  awards: [
    { date: '12/2026', title: 'Academic Excellence Scholarship (Summer 2026)', issuer: 'University of Science, VNU-HCM', description: 'Awarded for a top-20 GPA in the academic year.' },
    { date: '11/2026', title: 'Excellent Student Research Award in Science and Technology', issuer: 'University of Science, VNU-HCM' },
    { title: 'Odon Vallet Scholarship', featured: true, issuer: 'Rencontres du Vietnam', url: 'https://www.fondationvallet.org/bourses/vietnam/', description: 'Awarded twice, at two stages of study.',
      rounds: [
        { date: '09/2026', stage: 'University', description: 'Awarded to outstanding students across Vietnam, with separate selections for the South and the North; received in the Southern round. One of the top 30 awardees at HCMUS and one of 7 in the Faculty of Information Technology.' },
        { date: '08/2022', stage: 'High school', description: 'Awarded to top students across Southern Vietnam. One of 5 awardees at the school, for the most outstanding academic achievement in the school.' },
      ] },
    { date: '08/2026', title: 'Outstanding Thesis (10/10)', description: 'Outstanding thesis performance with a maximum score of 10/10.' },
    { date: '2026', title: 'First Place, MICCAI STSR Challenge', issuer: 'MICCAI 2026', description: 'Winning solution in the STSR Challenge at MICCAI 2026.' },
    { date: '01/2026', title: 'Dean’s List, Academic Year 2024-2025', featured: true, issuer: 'Faculty of Information Technology, University of Science, VNU-HCM', description: 'Highest GPA on the Faculty of Information Technology Dean’s List; recognizes the top 5% in academic performance.' },
    { date: '07/2025', title: 'First Place in the Retrieval Task, ALQAC 2025', issuer: 'JAIST · Program committee: JAIST, NII, VNU-HCMUS and VNU-UET', description: 'Winning legal-document retrieval system at the Automated Legal Question Answering Competition.' },
    { date: '09/2024 - 05/2025', title: 'Academic Excellence Scholarship (Winter 2024 & Spring 2025)', issuer: 'University of Science, VNU-HCM', description: 'Awarded for a top-20 GPA in the academic year.' },
    { date: '05/2022', title: 'Third Prize, Vietnam National Olympiad', issuer: 'Vietnam Ministry of Education and Training', description: 'National-level recognition in Chemistry for high-school students.' },
    { date: '04/2022', title: 'Traditional Flag for Academic Excellence', issuer: 'Nguyen Quang Dieu High School for the Gifted', description: 'Awarded to only one student in the school, for outstanding academic performance and dedication.' },
    { date: '01/2022', title: 'First Prize, Provincial Excellent Student Contest', issuer: 'Dong Thap Department of Education and Training', description: 'Valedictorian in the provincial Chemistry competition.' },
    { date: '08/2021', title: 'Silver Medal, Southern Olympiad', issuer: 'Organizing Board of the Southern Chemistry Olympiad', description: 'Recognizes achievement in the regional Chemistry Olympiad.' },
    { date: '04/2021', title: 'Silver Medal, 30/4 Traditional Olympiad', issuer: 'HCMC Department of Education and Training', description: 'Chemistry distinction at the inter-school academic competition for high-school students.' },
    { date: '01/2021', title: 'Third Prize, Provincial Excellent Student Contest', issuer: 'Dong Thap Department of Education and Training', description: 'Provincial-level recognition for achievement in Chemistry.' },
  ],
};
// Blog & Notes posts live in /content/posts/*.md (see src/posts.js and .pages.yml).
