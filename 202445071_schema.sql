-- 1. 사용자 테이블 (최상위 부모)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(100),
    greeting VARCHAR(255),
    bio TEXT,
    email VARCHAR(100),
    github_url VARCHAR(255)
);

-- 2. 스킬 카테고리 (Lookup Table) - Frontend, Backend 등
CREATE TABLE skill_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

-- 3. 태그 테이블 (Lookup Table) - React, Node.js 등 (프로젝트와 N:M 관계를 위함)
CREATE TABLE tags (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

-- 4. 스킬 테이블 (User와 Category를 참조)
CREATE TABLE skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    category_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    proficiency INT CHECK (proficiency BETWEEN 0 AND 100),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES skill_categories(id) ON DELETE CASCADE
);

-- 5. 프로젝트 테이블 (User를 참조)
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    github_url VARCHAR(255),
    demo_url VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 6. 프로젝트-태그 연결 테이블 (Junction Table, N:M 다대다 관계 구현)
CREATE TABLE project_tags (
    project_id INT NOT NULL,
    tag_id INT NOT NULL,
    PRIMARY KEY (project_id, tag_id),
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

-- 7. 경력 테이블 (User를 참조)
CREATE TABLE experiences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    role VARCHAR(100),
    company VARCHAR(100),
    period VARCHAR(50),
    description TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ==========================================
-- 초기 데이터 삽입 (SEED DATA)
-- ==========================================

-- 1. 사용자 생성
INSERT INTO users (name, role, greeting, bio, email, github_url) VALUES 
('정진혁', '인하공업전문대학 컴퓨터시스템공학과', '안녕하세요, 저는', '2023년 3월에 입학하여 개발자의 꿈을 키우고 있는 정진혁입니다. 현재 웹 개발과 클라우드 환경 구축을 열심히 공부하고 있습니다.', '202445071@itc.ac.kr', 'https://github.com/jinhyeok112');

-- 2. 카테고리 생성
INSERT INTO skill_categories (name) VALUES ('Frontend'), ('Backend'), ('Database'), ('DevOps'), ('Tools');

-- 3. 태그 생성
INSERT INTO tags (name) VALUES ('React'), ('TypeScript'), ('Tailwind'), ('Node.js'), ('MySQL'), ('Docker'), ('RabbitMQ'), ('Python'), ('Flask');

-- 4. 스킬 등록 (Category ID 참조)
INSERT INTO skills (user_id, category_id, name, proficiency) VALUES 
(1, 1, 'React / Next.js', 90),
(1, 1, 'TypeScript', 85),
(1, 2, 'Node.js / Express', 80),
(1, 3, 'MySQL / PostgreSQL', 75),
(1, 4, 'AWS (EC2, S3)', 60),
(1, 5, 'Git / GitHub', 90);

-- 5. 프로젝트 등록
INSERT INTO projects (user_id, title, description, image_url, github_url, demo_url) VALUES 
(1, 'E-Commerce 마이크로서비스', 'Node.js와 RabbitMQ를 사용하여 구축한 온라인 스토어용 확장 가능한 백엔드 시스템입니다.', 'https://picsum.photos/600/400?random=1', 'https://github.com/example/ecommerce', 'https://aws.amazon.com/ec2'),
(1, 'AI 이미지 분석기', 'Google Gemini Vision API를 통합하여 업로드된 이미지를 분석하는 React 애플리케이션 프로젝트입니다.', 'https://picsum.photos/600/400?random=2', 'https://github.com/example/ai-analyzer', NULL),
(1, '대학 강의 시간표 스케줄러', '유전 알고리즘을 기반으로 학생들이 충돌 없이 학기 시간표를 짤 수 있도록 돕는 프로그램입니다.', 'https://picsum.photos/600/400?random=3', 'https://github.com/example/scheduler', NULL);

-- 6. 프로젝트-태그 연결 (다대다 관계 매핑)
-- E-Commerce (Project 1) -> Node.js(4), MySQL(5), Docker(6), RabbitMQ(7)
INSERT INTO project_tags (project_id, tag_id) VALUES (1, 4), (1, 5), (1, 6), (1, 7);

-- AI Analyzer (Project 2) -> React(1), TypeScript(2), Tailwind(3)
INSERT INTO project_tags (project_id, tag_id) VALUES (2, 1), (2, 2), (2, 3);

-- Scheduler (Project 3) -> Python(8), Flask(9)
INSERT INTO project_tags (project_id, tag_id) VALUES (3, 8), (3, 9);

-- 7. 경력 등록
INSERT INTO experiences (user_id, role, company, period, description) VALUES 
(1, '인하공업전문대학 재학', '인하공업전문대학', '2023.03 ~ ', '컴퓨터시스템공학과 전공 과정을 이수 중입니다.');