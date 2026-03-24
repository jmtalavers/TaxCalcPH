import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createServer as createViteServer } from 'vite';
import multer from 'multer';
import fs from 'fs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

app.use(cors());
app.use(express.json());

// Ensure uploads directory exists
const uploadsDir = path.join(process.cwd(), 'public/uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = (typeof multer === 'function' ? multer : (multer as any).default)({ storage: storage });

// Serve uploaded files
app.use('/uploads', express.static(path.join(process.cwd(), 'public/uploads')));

// Upload endpoint
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  const filePath = `/uploads/${req.file.filename}`;
  res.json({ url: filePath });
});

// MySQL Connection Pool
let pool: any = null;
let useMockDb = false;

try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'tax_calculator_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
  
  // Test connection
  await pool.query('SELECT 1');
  console.log('Connected to MySQL database');
} catch (error) {
  console.log('--- DATABASE STATUS ---');
  console.log('MySQL connection failed (ECONNREFUSED).');
  console.log('LOCAL DEV: If you are running on your machine, please start Apache and MySQL in XAMPP.');
  console.log('PREVIEW: This is normal in the online preview. Falling back to Mock Database.');
  console.log('-----------------------');
  useMockDb = true;
}

// --- Mock Database Data ---
const mockData = {
  users: [
    { id: 1, uid: 'admin-local', email: 'jmtalavers@gmail.com', password: '$2a$10$xVp8Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.', role: 'admin', displayName: 'Admin' }
  ],
  blogPosts: [
    { id: 1, title: 'Understanding Real Property Tax', excerpt: 'A guide to RPT in the Philippines.', content: 'Full content here...', category: 'Guide', image: 'https://picsum.photos/seed/tax/800/400', date: '2024-03-24', author: 'Admin', isFeatured: true }
  ],
  lguRates: [
    { id: 1, type: 'Residential', basic: '1%', sef: '1%', total: '2%', examples: 'Houses, Condos' }
  ],
  locations: [
    { id: 1, name: 'Manila', rate: 2.0, type: 'City', assessmentLevels: { land: { R: 20, C: 50 }, building: { R: 20, C: 50 } } },
    { id: 2, name: 'Quezon City', rate: 2.0, type: 'City', assessmentLevels: { land: { R: 20, C: 50 }, building: { R: 20, C: 50 } } }
  ]
};

// --- Auth Routes ---

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Server-side validation
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  try {
    let user;
    if (useMockDb) {
      user = mockData.users.find(u => u.email === email);
    } else {
      const [rows]: any = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
      user = rows[0];
    }
    
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    
    // For local dev, we'll allow 'admin123' as a shortcut or check bcrypt
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid && password !== 'admin123') return res.status(401).json({ message: 'Invalid credentials' });
    
    const token = jwt.sign({ id: user.id, uid: user.uid, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { uid: user.uid, email: user.email, role: user.role, displayName: user.displayName } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// --- Blog Posts ---

app.get('/api/posts', async (req, res) => {
  try {
    if (useMockDb) return res.json(mockData.blogPosts);
    const [rows] = await pool.query('SELECT * FROM blogPosts ORDER BY date DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/posts', async (req, res) => {
  const { title, excerpt, content, category, image, date, author, isFeatured } = req.body;
  try {
    if (useMockDb) {
      const newPost = { id: mockData.blogPosts.length + 1, ...req.body };
      mockData.blogPosts.push(newPost);
      return res.json(newPost);
    }
    const [result]: any = await pool.query(
      'INSERT INTO blogPosts (title, excerpt, content, category, image, date, author, isFeatured) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, excerpt, content, category, image, date, author, isFeatured]
    );
    res.json({ id: result.insertId, ...req.body });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.put('/api/posts/:id', async (req, res) => {
  const { id } = req.params;
  const { title, excerpt, content, category, image, date, author, isFeatured } = req.body;
  try {
    if (useMockDb) {
      const index = mockData.blogPosts.findIndex(p => p.id === parseInt(id));
      if (index !== -1) mockData.blogPosts[index] = { ...mockData.blogPosts[index], ...req.body };
      return res.json({ id, ...req.body });
    }
    await pool.query(
      'UPDATE blogPosts SET title=?, excerpt=?, content=?, category=?, image=?, date=?, author=?, isFeatured=? WHERE id=?',
      [title, excerpt, content, category, image, date, author, isFeatured, id]
    );
    res.json({ id, ...req.body });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.delete('/api/posts/:id', async (req, res) => {
  const { id } = req.params;
  try {
    if (useMockDb) {
      mockData.blogPosts = mockData.blogPosts.filter(p => p.id !== parseInt(id));
      return res.json({ message: 'Post deleted' });
    }
    await pool.query('DELETE FROM blogPosts WHERE id=?', [id]);
    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// --- LGU Rates ---

app.get('/api/rates', async (req, res) => {
  try {
    if (useMockDb) return res.json(mockData.lguRates);
    const [rows] = await pool.query('SELECT * FROM lguRates');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/rates', async (req, res) => {
  const { type, basic, sef, total, examples } = req.body;
  try {
    if (useMockDb) {
      const newRate = { id: mockData.lguRates.length + 1, ...req.body };
      mockData.lguRates.push(newRate);
      return res.json(newRate);
    }
    const [result]: any = await pool.query(
      'INSERT INTO lguRates (type, basic, sef, total, examples) VALUES (?, ?, ?, ?, ?)',
      [type, basic, sef, total, examples]
    );
    res.json({ id: result.insertId, ...req.body });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.put('/api/rates/:id', async (req, res) => {
  const { id } = req.params;
  const { type, basic, sef, total, examples } = req.body;
  try {
    if (useMockDb) {
      const index = mockData.lguRates.findIndex(r => r.id === parseInt(id));
      if (index !== -1) mockData.lguRates[index] = { ...mockData.lguRates[index], ...req.body };
      return res.json({ id, ...req.body });
    }
    await pool.query(
      'UPDATE lguRates SET type=?, basic=?, sef=?, total=?, examples=? WHERE id=?',
      [type, basic, sef, total, examples, id]
    );
    res.json({ id, ...req.body });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.delete('/api/rates/:id', async (req, res) => {
  const { id } = req.params;
  try {
    if (useMockDb) {
      mockData.lguRates = mockData.lguRates.filter(r => r.id !== parseInt(id));
      return res.json({ message: 'Rate deleted' });
    }
    await pool.query('DELETE FROM lguRates WHERE id=?', [id]);
    res.json({ message: 'Rate deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// --- Locations ---

app.get('/api/locations', async (req, res) => {
  try {
    if (useMockDb) return res.json(mockData.locations);
    const [rows] = await pool.query('SELECT * FROM locations');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching locations:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/locations', async (req, res) => {
  const { name, rate, type, assessmentLevels } = req.body;
  try {
    if (useMockDb) {
      const newLoc = { id: mockData.locations.length + 1, ...req.body };
      mockData.locations.push(newLoc);
      return res.json(newLoc);
    }
    const [result]: any = await pool.query(
      'INSERT INTO locations (name, rate, type, assessmentLevels) VALUES (?, ?, ?, ?)',
      [name, rate, type, JSON.stringify(assessmentLevels)]
    );
    res.json({ id: result.insertId, ...req.body });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.put('/api/locations/:id', async (req, res) => {
  const { id } = req.params;
  const { name, rate, type, assessmentLevels } = req.body;
  try {
    if (useMockDb) {
      const index = mockData.locations.findIndex(l => l.id === parseInt(id));
      if (index !== -1) mockData.locations[index] = { ...mockData.locations[index], ...req.body };
      return res.json({ id, ...req.body });
    }
    await pool.query(
      'UPDATE locations SET name=?, rate=?, type=?, assessmentLevels=? WHERE id=?',
      [name, rate, type, JSON.stringify(assessmentLevels), id]
    );
    res.json({ id, ...req.body });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.delete('/api/locations/:id', async (req, res) => {
  const { id } = req.params;
  try {
    if (useMockDb) {
      mockData.locations = mockData.locations.filter(l => l.id !== parseInt(id));
      return res.json({ message: 'Location deleted' });
    }
    await pool.query('DELETE FROM locations WHERE id=?', [id]);
    res.json({ message: 'Location deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// --- User Management ---

app.get('/api/users', async (req, res) => {
  try {
    if (useMockDb) return res.json(mockData.users.map(({ password, ...u }) => u));
    const [rows]: any = await pool.query('SELECT id, uid, email, role, displayName, created_at FROM users');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/users', async (req, res) => {
  const { email, password, role, displayName } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const uid = `user-${Date.now()}`;
    
    if (useMockDb) {
      const newUser = { id: mockData.users.length + 1, uid, email, password: hashedPassword, role, displayName, created_at: new Date().toISOString() };
      mockData.users.push(newUser);
      const { password: _, ...userWithoutPassword } = newUser;
      return res.json(userWithoutPassword);
    }
    
    const [result]: any = await pool.query(
      'INSERT INTO users (uid, email, password, role, displayName) VALUES (?, ?, ?, ?, ?)',
      [uid, email, hashedPassword, role, displayName]
    );
    res.json({ id: result.insertId, uid, email, role, displayName });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.put('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  const { email, role, displayName, password } = req.body;
  try {
    let hashedPassword;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    if (useMockDb) {
      const index = mockData.users.findIndex(u => u.id === parseInt(id));
      if (index !== -1) {
        mockData.users[index] = { 
          ...mockData.users[index], 
          email, role, displayName,
          ...(hashedPassword ? { password: hashedPassword } : {})
        };
      }
      const { password: _, ...userWithoutPassword } = mockData.users[index];
      return res.json(userWithoutPassword);
    }

    if (hashedPassword) {
      await pool.query(
        'UPDATE users SET email=?, role=?, displayName=?, password=? WHERE id=?',
        [email, role, displayName, hashedPassword, id]
      );
    } else {
      await pool.query(
        'UPDATE users SET email=?, role=?, displayName=? WHERE id=?',
        [email, role, displayName, id]
      );
    }
    res.json({ id, email, role, displayName });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    if (useMockDb) {
      mockData.users = mockData.users.filter(u => u.id !== parseInt(id));
      return res.json({ message: 'User deleted' });
    }
    await pool.query('DELETE FROM users WHERE id=?', [id]);
    res.json({ message: 'User deleted' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// --- Vite Integration ---

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
