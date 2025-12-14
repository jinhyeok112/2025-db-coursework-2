import { Project, Skill, Experience } from './types';

export const STUDENT_NAME = "정진혁";
export const STUDENT_ID = "202445071"; 
export const STUDENT_EMAIL = "202445071@itc.ac.kr";

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce 마이크로서비스",
    description: "Node.js와 RabbitMQ를 사용하여 구축한 온라인 스토어용 확장 가능한 백엔드 시스템입니다.",
    tags: ["Node.js", "MySQL", "Docker", "RabbitMQ"],
    imageUrl: "https://picsum.photos/600/400?random=1",
    githubUrl: "https://github.com/example/ecommerce",
    demoUrl: "https://aws.amazon.com/ec2"
  },
  {
    id: 2,
    title: "AI 이미지 분석기",
    description: "Google Gemini Vision API를 통합하여 업로드된 이미지를 분석하는 React 애플리케이션 프로젝트입니다.",
    tags: ["React", "TypeScript", "Gemini API", "Tailwind"],
    imageUrl: "https://picsum.photos/600/400?random=2",
    githubUrl: "https://github.com/example/ai-analyzer"
  },
  {
    id: 3,
    title: "대학 강의 시간표 스케줄러",
    description: "유전 알고리즘을 기반으로 학생들이 충돌 없이 학기 시간표를 짤 수 있도록 돕는 프로그램입니다.",
    tags: ["Python", "Algorithms", "Flask", "SQLite"],
    imageUrl: "https://picsum.photos/600/400?random=3",
    githubUrl: "https://github.com/example/scheduler"
  }
];

export const SKILLS: Skill[] = [
  { name: "React / Next.js", level: 90, category: "Frontend" },
  { name: "TypeScript", level: 85, category: "Frontend" },
  { name: "Node.js / Express", level: 80, category: "Backend" },
  { name: "MySQL / PostgreSQL", level: 75, category: "Database" },
  { name: "AWS (EC2, S3)", level: 60, category: "DevOps" },
  { name: "Git / GitHub", level: 90, category: "Tools" },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "인하공업전문대학 재학",
    company: "인하공업전문대학",
    period: "2023.03 ~ ",
    description: "컴퓨터시스템공학과 전공 과정을 이수 중입니다."
  }
];

export const HERO_TEXT = {
  greeting: "안녕하세요, 저는",
  role: "인하공업전문대학 컴퓨터시스템공학과",
  bio: "2023년 3월에 입학하여 개발자의 꿈을 키우고 있는 정진혁입니다. 현재 웹 개발과 클라우드 환경 구축을 열심히 공부하고 있습니다."
};
