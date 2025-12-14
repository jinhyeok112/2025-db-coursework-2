import React, { useState, useEffect } from 'react';
import { HERO_TEXT, PROJECTS as DEFAULT_PROJECTS, SKILLS as DEFAULT_SKILLS, EXPERIENCES as DEFAULT_EXPERIENCES, STUDENT_NAME as DEFAULT_NAME, STUDENT_EMAIL as DEFAULT_EMAIL } from './constants';
import { Project, Skill, Experience } from './types';
import AIChat from './components/AIChat';

// API Configuration
const API_URL = 'http://localhost:3001/api';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // State for data fetched from DB
  const [profile, setProfile] = useState({
    name: DEFAULT_NAME,
    role: HERO_TEXT.role,
    greeting: HERO_TEXT.greeting,
    bio: HERO_TEXT.bio,
    email: DEFAULT_EMAIL,
    githubUrl: 'https://github.com/jinhyeok112'
  });
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [skills, setSkills] = useState<Skill[]>(DEFAULT_SKILLS);
  const [experiences, setExperiences] = useState<Experience[]>(DEFAULT_EXPERIENCES);
  const [isDbConnected, setIsDbConnected] = useState(false);

  // Fetch data from MySQL Backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Profile
        const profileRes = await fetch(`${API_URL}/profile`);
        if (profileRes.ok) {
          const profileData = await profileRes.json();
          if (profileData) {
            setProfile({
              name: profileData.name,
              role: profileData.role,
              greeting: profileData.greeting,
              bio: profileData.bio,
              email: profileData.email,
              githubUrl: profileData.github_url
            });
          }
        }

        // Fetch Skills
        const skillsRes = await fetch(`${API_URL}/skills`);
        if (skillsRes.ok) {
          const skillsData = await skillsRes.json();
          setSkills(skillsData);
        }

        // Fetch Projects
        const projectsRes = await fetch(`${API_URL}/projects`);
        if (projectsRes.ok) {
          const projectsData = await projectsRes.json();
          // Backend sends snake_case, map to camelCase for typescript interface if needed
          // Assuming backend sends correct structure or we map it here:
          const mappedProjects = projectsData.map((p: any) => ({
            id: p.id,
            title: p.title,
            description: p.description,
            tags: p.tags, // Already parsed by backend
            imageUrl: p.image_url,
            githubUrl: p.github_url,
            demoUrl: p.demo_url
          }));
          setProjects(mappedProjects);
        }

        // Fetch Experiences
        const expRes = await fetch(`${API_URL}/experiences`);
        if (expRes.ok) {
          const expData = await expRes.json();
          setExperiences(expData);
        }

        setIsDbConnected(true);
      } catch (error) {
        console.warn("Backend API not reachable. Using fallback data.", error);
        setIsDbConnected(false);
      }
    };

    fetchData();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-100 selection:bg-primary selection:text-white">
      {/* Disclaimer Banner */}
      <div className={`border-b text-xs text-center py-2 px-4 ${isDbConnected ? 'bg-green-600/20 border-green-600/50 text-green-200' : 'bg-yellow-600/20 border-yellow-600/50 text-yellow-200'}`}>
        {isDbConnected 
          ? "※ MySQL 데이터베이스와 성공적으로 연결되었습니다." 
          : "※ 서버 연결 실패: 현재 정적(Fallback) 데이터를 표시 중입니다. (Backend 실행 필요)"}
      </div>

      {/* Navigation */}
      <nav className="fixed top-8 w-full z-30 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent cursor-pointer" onClick={() => scrollToSection('home')}>
            {profile.name}
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {['Home', 'About', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === item.toLowerCase() ? 'text-primary' : 'text-slate-400'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 border-b border-slate-700">
            <div className="flex flex-col p-4 space-y-4">
              {['Home', 'About', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-slate-300 hover:text-primary"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex items-center pt-24">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <p className="text-primary font-medium tracking-wide">{profile.greeting}</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              {profile.name}
            </h1>
            <h2 className="text-2xl md:text-3xl text-slate-400 font-light">
              {profile.role}
            </h2>
            <p className="text-slate-400 max-w-lg leading-relaxed">
              {profile.bio}
            </p>
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => scrollToSection('projects')}
                className="bg-primary hover:bg-blue-600 text-white px-8 py-3 rounded-full font-medium transition-all hover:shadow-lg hover:shadow-primary/25"
              >
                프로젝트 보기
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="border border-slate-600 hover:border-white text-slate-300 hover:text-white px-8 py-3 rounded-full font-medium transition-all"
              >
                연락하기
              </button>
            </div>
          </div>
          <div className="hidden md:flex justify-center relative">
             <div className="absolute w-72 h-72 bg-primary/20 rounded-full blur-3xl -z-10 top-10 right-10"></div>
             <div className="absolute w-72 h-72 bg-accent/20 rounded-full blur-3xl -z-10 bottom-10 left-10"></div>
             {/* Profile Image Placeholder */}
             <div className="w-80 h-80 bg-slate-800 rounded-2xl flex flex-col items-center justify-center border-2 border-slate-700 shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10"></div>
                <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600 mb-4"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                <span className="text-slate-500 font-mono text-sm">Profile Image</span>
             </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-16 text-center">
            <span className="border-b-4 border-primary pb-2">About Me</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-white flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                기술 스택
              </h3>
              <div className="space-y-6">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300 font-medium">{skill.name}</span>
                      <span className="text-slate-500 text-sm">{skill.category}</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-6 text-white flex items-center gap-2">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                 경력 사항
              </h3>
              <div className="space-y-8 relative border-l-2 border-slate-800 ml-3 pl-8">
                {experiences.map((exp) => (
                  <div key={exp.id} className="relative">
                    <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-slate-900 border-4 border-primary"></span>
                    <h4 className="text-lg font-bold text-white">{exp.role}</h4>
                    <p className="text-primary text-sm mb-2">{exp.company} | {exp.period}</p>
                    <p className="text-slate-400 text-sm">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-16 text-center">
            <span className="border-b-4 border-primary pb-2">Featured Projects</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="group bg-slate-800 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-2 border border-slate-700">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="p-2 bg-white rounded-full text-slate-900 hover:bg-primary hover:text-white transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    </a>
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer" className="p-2 bg-white rounded-full text-slate-900 hover:bg-primary hover:text-white transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                      </a>
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-900 text-slate-300 border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl border border-slate-700 text-center">
            <h2 className="text-3xl font-bold mb-8 text-white">Contact Info</h2>
            
            <p className="text-slate-400 mb-8">
              관심 가져주셔서 감사합니다.<br/>
              아래 이메일로 연락 주시면 빠르게 답변 드리겠습니다.
            </p>

            <div className="flex flex-col items-center gap-4">
              <div className="p-4 bg-slate-900 rounded-full text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <h3 className="text-xl font-bold text-white">Email Me</h3>
              <a href={`mailto:${profile.email}`} className="text-lg text-primary hover:text-blue-400 transition-colors">
                {profile.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-slate-800">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-500 mb-4">&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <div className="flex justify-center gap-6 mb-8">
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              GitHub
            </a>
          </div>
          
          <div className="text-xs text-slate-600 flex flex-col items-center gap-2">
            <p>Built with React, TypeScript, Tailwind CSS & Google Gemini</p>
          </div>
        </div>
      </footer>

      {/* Helper Components */}
      <AIChat />
    </div>
  );
}

export default App;
