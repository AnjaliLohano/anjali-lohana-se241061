const http = require('http');

const PORT = 3000;
const name = process.env.STUDENT_NAME || 'Student';
const rollNo = process.env.ROLL_NO || '';

// Homework task 4: change this text, push, and the pipeline runs again
const message = 'Hello, this is my updated app!';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(`${message}\nName: ${name}\nRoll No: ${rollNo}\n`);
});

server.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
