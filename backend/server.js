const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let goals = [];

app.post('/api/goals', (req, res) => {
  const { id, text, deadline } = req.body;
  const newGoal = { id, text, deadline };
  goals.push(newGoal);
  res.status(201).json(newGoal);
});

app.delete('/api/goals/:id', (req, res) => {
  const { id } = req.params;
  goals = goals.filter(goal => goal.id !== id);
  res.status(200).json({ message: 'Meta eliminada' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});