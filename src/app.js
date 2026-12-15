import express from 'express';

const app = express();
app.use(express.json());

const tasks = [];

app.get('/health', (req, res) => {
  res.json({ status: 'ok', version: process.env.APP_VERSION ?? 'dev' });
});

app.get('/version', (req, res) => {
  res.json({ version: process.env.APP_VERSION ?? 'dev' });
});

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'title is required' });
  }
  const task = { id: tasks.length + 1, title };
  tasks.push(task);
  res.status(201).json(task);
});

export default app;
