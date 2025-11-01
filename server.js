//MySQL

const mysql = require('mysql');

const connection= mysql.createConnection({
    host: 'localhost',
    user: 'user',
    password: '123',
    database: 'test_db'
});

connection.connect((err) => {
    if (err) throw errr;
    console.log('Connected to MySQL database');
});

const createTableQuery = `
      CREATE TABLE students2 (
        if INT AUTO_INCREMENT PRIMARY KEY, 
        name VARCHAR(50),
        age INT,
        grade VARCHAR(5) 
)`;

//createtablequery

connection.query(createTableQuery, (err, result) => {
    if (err) throw err;
    console.log('Table created successfully');
});


//insertquery

const insertQuery = `
INSERT INTO students2 (name, age, grade)
VALUES ?
`;

const values = [
    ['Parrot', 20, 'A'],
    ['Ro', 17, 'B'],
    ['Zam', 21, 'C'],
    ['Mapicc', 19, 'D'],
    ['Sharpness', 19, 'D']
];

connection.query(insertQuery, [values], (err, result) => {
    if (err) throw err;
    console.log(`${result.affectedRows} records inserted`);
});

//selectallquery

const selectAllQuery = `SELECT` * FROM `students2`;

connection.query(selectAllQuery, (err, results) => {
    if (err) throw err;
    console.log('All Students: ');
    console.log(results);   
});

//selectconditionquery

const selectConditionQuery = `
SELECT * FROM students2 WHERE grade = 'A' AND age >= 22
`;

connection.query(selectConditionQuery, (err, results) => {
    if (err) throw err;
    console.log('Students with grade A and age >= 19: ');
    console.log(results);
})