const express = require('express');
const app = express();
const PORT = 3100;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.set('view engine', 'ejs');


app.use(express.static('public'));


let tasks = [
  { id: 1, title: 'Apprendre Express', done: false },
  { id: 2, title: 'Créer une application de démonstration', done: true }
];


app.get('/', (req, res) => {
  res.render('index', { user: 'Ali Chniter' });
});


app.get('/tasks', (req, res) => {
  res.render('tasks', { tasks });
});


app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});


app.post('/api/tasks', (req, res) => {
  if (!req.body.title || req.body.title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    done: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.get('/about', (req, res) => {
  res.render('about', { bio: 'I\'m Ali Chniter and i\'m doing Full Stack TP :D.' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { email: 'chniter.ali20@gmail.com' });
});


app.get('/profile', (req, res) => {
  const user = {
    name: 'Ali Chniter',
    age: 21,
    occupation: 'Software Engineer',
    hobbies: ['Coding', 'Lifting Weights', 'Trading']
  };
  res.render('profile', { user });
});


app.listen(PORT, () => console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`));