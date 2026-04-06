const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

let students = [];

const simulateDbOperation = async (data, delay = 500) => {
    return new Promise((resolve) => setTimeout(() => resolve(data), delay));
};

// Homepage
app.get('/', (req, res) => {
    res.send('Welcome to the Student Records API! Use /students to GET or POST student data.');
});

// Add a student
app.post('/students', async (req, res) => {
    try {
        const { name, age, grade } = req.body;
        if (!name || !age || !grade) {
            return res.status(400).json({ message: 'Missing student data!' });
        }

        const newStudent = { id: students.length + 1, name, age, grade };
        await simulateDbOperation(null, 300);
        students.push(newStudent);

        res.status(201).json({ message: 'Student added!', student: newStudent });
    } catch (error) {
        res.status(500).json({ message: 'Error adding student', error: error.message });
    }
});

// Get all students (JSON)
app.get('/students', async (req, res) => {
    try {
        const allStudents = await simulateDbOperation(students, 300);
        res.json(allStudents);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching students', error: error.message });
    }
});

// Project Page: view students in HTML
app.get('/students-page', async (req, res) => {
    try {
        const allStudents = await simulateDbOperation(students, 300);

        let html = `
        <html>
            <head>
                <title>Student Records</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    h1 { color: #333; }
                    ul { list-style: none; padding: 0; }
                    li { margin: 5px 0; padding: 5px; background: #f2f2f2; border-radius: 4px; }
                </style>
            </head>
            <body>
                <h1>Student Records</h1>
                <ul>
        `;

        allStudents.forEach(student => {
            html += `<li>${student.id}. ${student.name} - Age: ${student.age}, Grade: ${student.grade}</li>`;
        });

        html += `
                </ul>
            </body>
        </html>
        `;

        res.send(html);
    } catch (error) {
        res.status(500).send("Error loading students page");
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});