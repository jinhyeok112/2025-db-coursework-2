# 개인 포트폴리오 프로젝트 (Personal Portfolio)

인하공업전문대학 컴퓨터시스템공학과 정진혁의 포트폴리오 웹사이트입니다.
React(프론트엔드), Node.js(백엔드), MySQL(데이터베이스)을 연동하여 개발했으며, Google Gemini API를 이용한 AI 챗봇 기능을 포함하고 있습니다.

## 기술 스택

*   **Frontend**: React, TypeScript, Tailwind CSS
*   **Backend**: Node.js, Express
*   **Database**: MySQL (정규화된 테이블 구조 적용)
*   **AI**: Google Gemini API

## 데이터베이스 구성

데이터 중복을 줄이기 위해 테이블을 나누고 외래 키(Foreign Key)로 연결했습니다.

*   **Tables**: `users`, `projects`, `skills`, `experiences`, `tags`, `skill_categories`
*   **특징**: 프로젝트와 태그는 N:M 관계(project_tags 테이블)로 연결되어 있습니다.
