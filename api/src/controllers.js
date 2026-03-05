const db = require('./db');

exports.list = (req, res) => {
  res.json(db.getAll());
};

exports.create = (req, res) => {
  const task = db.create(req.body.text);
  res.status(201).json(task);
};

exports.update = (req, res) => {
  const task = db.update(Number(req.params.id), req.body);
  if (!task) return res.status(404).json({ error: 'Not found' });
  res.json(task);
};

exports.remove = (req, res) => {
  db.remove(Number(req.params.id));
  res.status(204).end();
};