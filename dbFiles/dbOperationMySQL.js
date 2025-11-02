import mysql from 'mysql2/promise';
import config from './dbConfigMySQL.js';

// Create a connection pool
const pool = mysql.createPool(config);

const getStudents = async () => {
    try {
        const [rows] = await pool.query('SELECT * FROM users');
        return rows;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

const createStudent = async (student) => {
    try {
        const [result] = await pool.query(
            'INSERT INTO users (username, password) VALUES (?, ?)',
            [student.username, student.password]
        );
        return result;
    } catch (error) {
        console.error('Error creating student:', error);
        throw error;
    }
};

// Operations for Mileage Table

const getMileage = async () => {
    try {
        const [rows] = await pool.query('SELECT * FROM Mileage');
        return rows;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

const createMileage = async (mileage) => {
    try {
        const [result] = await pool.query(
            'INSERT INTO Mileage (Student_ID, ENTRY_Date, Mileage) VALUES (?, ?, ?)',
            [mileage.Student_ID, mileage.ENTRY_Date, mileage.Mileage]
        );
        return result;
    } catch (error) {
        console.error('Error creating Mileage:', error);
        throw error;
    }
};

const getMileageDaily = async () => {
    try {
        const [rows] = await pool.query('SELECT * FROM StudentMileageSummaryPerDay');
        return rows;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

const getMileageMonthly = async () => {
    try {
        const [rows] = await pool.query('SELECT * FROM StudentMileageSummaryPerMonth');
        return rows;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

const getMileageTotal = async () => {
    try {
        const [rows] = await pool.query('SELECT * FROM StudentMileageSummaryTotal');
        return rows;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export default getStudents;
export { createStudent, getMileage, createMileage, getMileageDaily, getMileageMonthly, getMileageTotal };
