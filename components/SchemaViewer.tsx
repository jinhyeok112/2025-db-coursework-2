import React from 'react';
import { STUDENT_ID } from '../constants';

interface SchemaViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

const SchemaViewer: React.FC<SchemaViewerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const sqlContent = `
-- ${STUDENT_ID}_schema.sql
-- Database Schema for Portfolio Project

CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- Users Table (Admin)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    github_url VARCHAR(255),
    demo_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Skills Table
CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    proficiency INT CHECK (proficiency BETWEEN 0 AND 100),
    category ENUM('Frontend', 'Backend', 'Database', 'DevOps', 'Tools')
);

-- Messages (Contact Form)
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_name VARCHAR(100) NOT NULL,
    sender_email VARCHAR(100) NOT NULL,
    subject VARCHAR(200),
    message_body TEXT NOT NULL,
    received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample Data Insertion
INSERT INTO skills (name, proficiency, category) VALUES 
('React', 90, 'Frontend'),
('Node.js', 80, 'Backend');
  `;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
      <div className="bg-slate-800 rounded-lg max-w-2xl w-full max-h-[80vh] flex flex-col shadow-2xl border border-slate-700">
        <div className="p-4 border-b border-slate-700 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Database Schema & ERD Help</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div className="p-6 overflow-y-auto font-mono text-sm text-slate-300">
          <div className="mb-4 bg-blue-900/30 p-3 rounded border border-blue-800 text-blue-200">
            <strong>Assignment Tip:</strong> Copy the SQL below into a file named <code>{STUDENT_ID}_schema.sql</code> for your submission.
          </div>
          <pre className="bg-slate-950 p-4 rounded overflow-x-auto whitespace-pre-wrap">
            {sqlContent}
          </pre>
        </div>
        <div className="p-4 border-t border-slate-700 flex justify-end">
          <button 
            onClick={() => {
              navigator.clipboard.writeText(sqlContent);
              alert('SQL copied to clipboard!');
            }}
            className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded font-medium transition-colors"
          >
            Copy SQL
          </button>
        </div>
      </div>
    </div>
  );
};

export default SchemaViewer;
