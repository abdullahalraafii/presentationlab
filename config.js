// Paste your two Supabase values here (one time only). Never paste a secret or service_role key.
const SUPABASE_URL='https://qqtwmtprnummbbtkxccq.supabase.co';
const SUPABASE_KEY='sb_publishable_wP_q1RpoPwbhgboiNEC6Cw_zI2cgp7l';
const S=[
['01-09','Introduction to Neuroscience','Presentation structure: opening, introduction, objectives, conclusion'],
['01-23','Neuroinflammation and Microglia','Scientific storytelling: explain complex science as a story'],
['02-06','Alzheimer’s Disease and Metal Dyshomeostasis','Simplifying science: explain difficult concepts in easy English'],
['02-20','Cancer Biology and Tumor Progression','Slide design: clean, professional scientific slides'],
['03-06','Molecular Pathways in Cancer','Explaining mechanisms: pathways, diagrams and interactions'],
['03-20','Natural Products in Cancer Therapy','Scientific evidence: explain findings with confidence'],
['04-03','Introduction to Computational Drug Discovery','Technical communication: explain computational methods'],
['04-17','Molecular Docking and Binding Interactions','Data visualization: docking results, graphs and tables'],
['05-01','Molecular Dynamics Simulation','Complex results: communicate RMSD, RMSF and stability'],
['05-15','ADMET and Drug-Likeness Prediction','Critical thinking: limitations and interpretation'],
['05-29','Phytochemical Analysis and Natural Products','Connect experimental and computational findings'],
['06-12','From Research Idea to Scientific Publication','Persuasion: defend your hypothesis and decisions'],
['06-26','Your Own Research Project','Conference-level complete research presentation']];
const CHECK=['Research and collect references','Prepare outline','Design slides','Practice','Record a practice video','Deliver the presentation','Write a reflection'];
const CRIT=[['Confidence',15],['Voice clarity and pronunciation',15],['Scientific accuracy',20],['Slide design',10],['Body language',10],['Audience engagement',10],['Organization and storytelling',10],['Time management',10]];
const SKILLS=[['Public speaking',2,9],['Scientific storytelling',2,9],['English fluency',3,8],['Slide designing',4,9],['Scientific explanation',4,10],['Audience engagement',2,8],['Handling questions',2,9]];
const REF=['What did I do well?','What mistakes did I make?','Which questions could I not answer?','What feedback did I receive?','What will I improve next time?'];
const BADGE=[['🎤 First Voice',1],['📖 Science Storyteller',3],['🎨 Slide Architect',5],['🧬 Research Communicator',8],['🏆 Conference Ready',11],['🌟 Presentation Master',13]];
const PRACTICE=['Days 1–2: research the topic','Days 3–4: read papers','Days 5–6: outline','Days 7–8: design slides','Days 9–10: practice speaking','Days 11–12: record and review','Day 13: final rehearsal','Day 14: present and evaluate'];
const DEFAULTS={title:'Presentation Lab',tagline:'Research better. Present smarter. Communicate science.',notice:'',teal:'#18B6A4',blue:'#42A5F5',violet:'#7C6CF0',
sessions:S.map(x=>['2027-'+x[0],x[1],x[2]]),check:[...CHECK],criteria:CRIT.map(x=>x[0]),skills:SKILLS.map(x=>x[0]),reflection:[...REF],badges:BADGE.map(x=>x[0]),practice:[...PRACTICE]};
