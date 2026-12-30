import { site } from './site'

export const skills = [
  { name: 'Machine learning', short: 'ML', summary: 'Model pipelines, evaluation and the interfaces that make results inspectable. My AI–ML internship covered neural networks and on-device computer vision.', tools: ['Python', 'Scikit-learn', 'TF-IDF', 'TensorFlow', 'Keras', 'Deep learning', 'Computer vision', 'NLP'], project: 'news-classifier' },
  { name: 'Agentic AI', short: 'Agents', summary: 'Tool routing, retrieval and explicit verification. I’m exploring vector search and when fine-tuning can help a workflow.', tools: ['LLMs', 'Groq', 'Tool routing', 'RAG', 'Prompt engineering', 'Workflow evaluation'], project: 'insurance-project' },
  { name: 'Full stack', short: 'Stack', summary: 'Interfaces, APIs and data models designed around the job the product needs to do.', tools: ['React', 'TypeScript', 'Node.js', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker'], project: 'applicord' },
  { name: 'Algorithms', short: 'DSA', summary: 'The algorithmic foundations behind practice systems, ranking and problem solving.', tools: ['C++', 'Graph algorithms', 'Data structures', 'Prerequisite graphs', 'Ranking'], project: 'cp-roadmap' },
]

export const journey = [
  { period: '2023–2027', title: 'Computer Science at KIIT', note: 'Started with data structures and competitive programming, then took those fundamentals into web applications and AI projects.', source: site.linkedin },
  { period: '2025', title: 'Applied AI and cloud foundations', note: 'Completed an AI–ML virtual internship covering vision workflows and the AWS Academy Cloud Foundations program.', source: '/resume/#credentials' },
  { period: '2025–2026', title: 'Backend engineering intern at Fretbox', note: 'Built APIs for event registration and check-in, worked on OAuth single sign-on, and automated email invitations and RSVP workflows.', source: site.resume },
  { period: '2026', title: 'Personalized practice', note: 'Built the CP Roadmap Generator around skill profiles, prerequisite relationships and practice history.', source: '/work/cp-roadmap/' },
]

export const credentials = [
  ['AI–ML Virtual Internship', 'Google for Developers & AICTE EduSkills', '2025'],
  ['AWS Academy Cloud Foundations', 'Amazon Web Services', '2025'],
  ['Introduction to Mobile Development', 'Meta', '2026'],
]
