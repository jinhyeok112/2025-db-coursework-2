import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

console.log("------------------------------------------------");
console.log("Initializing Server...");

// Database Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'password', 
  database: process.env.DB_NAME || 'portfolio_db',
  multipleStatements: true // Allow multiple SQL statements for initialization
});

// Auto-run database.sql if DB doesn't exist or is empty (Simple check)
// Note: In production, migration tools are preferred.
const initDb = () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const sqlPath = path.join(__dirname, 'database.sql');
  
  try {
    const sql = fs.readFileSync(sqlPath, 'utf8');
    db.query(sql, (err) => {
      if (err) {
        console.error("Failed to initialize database from file:", err.message);
      } else {
        console.log("Database initialized/updated from database.sql");
      }
    });
  } catch (e) {
    console.log("database.sql file not found, skipping auto-init.");
  }
};

db.connect((err) => {
  if (err) {
    console.error('Warning: Database connection failed.');
    console.error('Error Code:', err.code);
    console.error('Error Message:', err.message);
    console.error('Make sure MySQL is running.');
  } else {
    console.log('Successfully connected to MySQL Database.');
    // Optional: Uncomment to reset DB on every start
    initDb(); 
  }
  console.log("------------------------------------------------");
});

// API Routes

// Health Check
app.get('/', (req, res) => {
  res.send('Portfolio Backend Server is Running!');
});

// 1. Get Profile Info (JOIN 없이 단일 조회, users 테이블이 중심)
app.get('/api/profile', (req, res) => {
  const query = 'SELECT name, role, greeting, bio, email, github_url FROM users LIMIT 1';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results || results.length === 0) return res.json({});
    res.json(results[0]);
  });
});

// 2. Get Skills (JOIN skills + skill_categories)
app.get('/api/skills', (req, res) => {
  const query = `
    SELECT s.name, s.proficiency as level, c.name as category 
    FROM skills s
    JOIN skill_categories c ON s.category_id = c.id
    ORDER BY s.proficiency DESC
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 3. Get Projects (Complex JOIN: projects + project_tags + tags)
// Uses JSON_ARRAYAGG to combine multiple tags into a single array per project
app.get('/api/projects', (req, res) => {
  const query = `
    SELECT 
      p.id, p.title, p.description, p.image_url, p.github_url, p.demo_url,
      JSON_ARRAYAGG(t.name) as tags
    FROM projects p
    LEFT JOIN project_tags pt ON p.id = pt.project_id
    LEFT JOIN tags t ON pt.tag_id = t.id
    GROUP BY p.id
  `;
  
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    
    // MySQL JSON_ARRAYAGG might return a string in some versions/configs, or an array.
    // Safe parsing:
    const projects = results.map(project => ({
      ...project,
      tags: typeof project.tags === 'string' ? JSON.parse(project.tags) : (project.tags || [])
    }));
    res.json(projects);
  });
});

// 4. Get Experiences (Simple FK check if needed, currently direct select)
app.get('/api/experiences', (req, res) => {
  const query = `
    SELECT id, role, company, period, description 
    FROM experiences 
    ORDER BY id DESC
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});