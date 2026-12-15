// ============================================================
// EDIT THIS FILE to update the whole site.
// Any value that starts with "REPLACE" is a placeholder: the site
// shows it as a dashed "(add link)" item until you fill it in.
// ============================================================

export const PROFILE = {
  name: 'Prathvik',
  headline: 'Final-year Information Science and Engineering student',
  roles: ['Software Engineer', 'AI/ML Engineer', 'Data Analyst', 'Cloud Engineer'],
  location: 'Bengaluru, Karnataka, India',
  intro:
    'I build software, machine learning and cloud projects, and I am looking for fresher roles where I can keep learning while shipping useful work.',
  about: [
    'I am a final-year Information Science and Engineering student at Nitte Meenakshi Institute of Technology, Bengaluru, with a strong base in programming, data analysis and problem solving.',
    'My projects cover machine learning for security and finance, interactive Streamlit apps, and serverless automation on AWS. I learn new tools quickly and like turning raw data into systems that support decisions.',
  ],
  email: 'prathvikshreeyan@gmail.com',
  github: 'https://github.com/Prathvik04',
  linkedin: 'https://linkedin.com/in/prathvikshreeyan',
  // Put your PDF in the /public folder, then set this to its file name, e.g. 'Prathvik_Resume.pdf'
  resume: 'RESUME_Prathvik.pdf',
  // Optional: put a photo in /public and set e.g. 'profile.jpg'. Leave empty to show the placeholder.
  photo:'/photo.jpg',
}

export const SKILLS = [
  { group: 'Programming', icon: 'code', items: ['Python', 'C++', 'Java', 'C', 'SQL'] },
  { group: 'Core CS', icon: 'cpu', items: ['Data Structures and Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] },
  { group: 'AI and ML', icon: 'brain', items: ['Scikit-learn', 'XGBoost', 'TensorFlow', 'Pandas', 'NumPy'] },
  { group: 'Data Analytics', icon: 'chart', items: ['Power BI', 'Excel', 'DAX', 'Matplotlib'] },
  { group: 'Cloud', icon: 'cloud', items: ['AWS EC2', 'S3', 'IAM', 'VPC', 'CloudWatch', 'Lambda'] },
  { group: 'Tools', icon: 'wrench', items: ['Git', 'GitHub', 'Linux', 'Streamlit'] },
]

export const PROJECTS = [
  {
    title: 'Drift-Aware Insider Threat Detection',
    points: [
      'Built an ML-based system to identify suspicious employee activities.',
      'Used Random Forest, Page-Hinkley drift detection, SHAP explanations and Streamlit.',
      'Worked with the CERT Insider Threat dataset.',
    ],
    tags: ['Python', 'Random Forest', 'Page-Hinkley', 'SHAP', 'Streamlit'],
    
  },
  {
    title: 'Loan Default Prediction',
    points: [
      'Developed a machine learning model to predict loan default risk.',
      'Handled class imbalance with SMOTE and trained an XGBoost classifier.',
      'Achieved an AUC score of 0.7689.',
      'Built an interactive Streamlit application.',
    ],
    tags: ['Python', 'Pandas', 'NumPy', 'SMOTE', 'XGBoost', 'Streamlit'],
   
  },
  {
    title: 'AWS Automated Image Processing',
    points: [
      'Developed an automated image processing pipeline using AWS S3 and Lambda.',
      'Implemented image validation, resizing and JPEG compression using Python and Pillow.',
    ],
    tags: ['AWS S3', 'AWS Lambda', 'Python', 'Pillow'],
    
  },
]

export const EDUCATION = [
  {
    degree: 'B.Tech in Information Science and Engineering',
    school: 'Nitte Meenakshi Institute of Technology, Bengaluru',
    detail: 'Graduating 2027 | CGPA 8.7',
  },
]

export const CERTS = [
  'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
  'Oracle Cloud Generative AI Professional',
  'Cisco Networking Basics',
  'Infosys Springboard Linux/Unix',
  'Simplilearn Data Scientist',
]
