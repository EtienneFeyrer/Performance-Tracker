import express from 'express';
import cors from 'cors';
import getStudents, { createStudent, getMileage, createMileage, getMileageDaily, getMileageMonthly, getMileageTotal } from './dbFiles/dbOperationMySQL.js';
import config from './config.js';

const API_PORT = process.env.PORT || 5000;
const app = express();
const vmIpAddress = config.vmIpAddress

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: `http://${vmIpAddress}:5173`, // NO trailing slash!
    credentials: true,
}));

app.post('/api', (req, res) => {
    console.log('API called');
    res.json({ message: 'Hello from the API' });
});

app.get('/students', async (req, res) => {
    try {
        const rows = await getStudents();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch students' });
    }
});
// New createStudent API endpoint
app.post('/students', async (req, res) => {
    try {
        const { username, password } = req.body; // Assuming the request body contains username and password
        const result = await createStudent({ username, password });
        res.json({ message: 'User created successfully', user: result });
    } catch (err) {
        console.error('Error creating user:', err);
        res.status(500).json({ error: 'Failed to create user' });
    }
});

app.get('/mileage', async (req, res) => {
    try {
        const rows = await getMileage();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch mileage' });
    }
});

app.post('/mileage', async (req, res) => {
    try {
        const result = await createMileage(req.body);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create mileage entry' });
    }
});

app.post('/quit', (req, res) => {
    res.json({ message: 'Goodbye' });
});

app.get('/mileage/daily', async (req, res) => {
    try {
        const rows = await getMileageDaily();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch daily mileage' });
    }
});

app.get('/mileage/monthly', async (req, res) => {
    try {
        const rows = await getMileageMonthly();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch monthly mileage' });
    }
});

app.get('/mileage/total', async (req, res) => {
    try {
        const rows = await getMileageTotal();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch total mileage' });
    }
});
// Example Node.js/Express endpoint
import { exec } from 'child_process';
app.post('/update-daily-summary', (req, res) => {
    exec('bash /home/admin2/scripts/UpdateStudentMileageSummaryPerDay.sh', (error, stdout, stderr) => {
        if (error) {
            console.error(`Error executing script: ${error}`);
            return res.status(500).send({ message: 'Error updating daily summary' });
        }
        res.send({ message: 'Daily summary updated successfully' });
    });
});
app.post('/update-monthly-summary', (req, res) => {
    exec('bash /home/admin2/scripts/UpdateStudentMileageSummaryPerMonth.sh', (error, stdout, stderr) => {
        if (error) {
            console.error(`Error executing script: ${error}`);
            return res.status(500).send({ message: 'Error updating monthly summary' });
        }
        res.send({ message: 'Monthly summary updated successfully' });
    });
});
app.listen(API_PORT, () => console.log(`Listening on port ${API_PORT}`));
