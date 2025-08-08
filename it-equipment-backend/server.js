const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());


const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'new_it_equipments_db'
});

// ตัวอย่าง API ดึงข้อมูลพนักงานทั้งหมด
app.get('/employees', (req, res) => {
  db.query('SELECT * FROM employees', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// เพิ่มข้อมูลพนักงาน
app.post('/employees', (req, res) => {
  const { name, department, email } = req.body;
  db.query('INSERT INTO employees (name, department, email) VALUES (?, ?, ?)', 
  [name, department, email], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Employee added', id: results.insertId });
  });
});

// ดึงข้อมูลอุปกรณ์ทั้งหมด
app.get('/devices', (req, res) => {
  const sql = `SELECT devices.*, device_types.name AS device_type 
               FROM devices JOIN device_types ON devices.device_type_id = device_types.id`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.post('/devices', (req, res) => {
  const { device_type_id, serial_number, model, status } = req.body;

  if (!device_type_id || !serial_number || !model) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const sql = `
    INSERT INTO devices (device_type_id, serial_number, model, status)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [device_type_id, serial_number, model, status || 'available'],
    (err, result) => {
      if (err) {
        console.error('Insert device error:', err);
        return res.status(500).json({ error: 'Database insert failed' });
      }
      res.json({ message: 'Device added successfully', id: result.insertId });
    }
  );
});

// app.post('/assignments', (req, res) => {
//   const { employee_id, cpu_id, monitor_id, notebook_id, ups_id } = req.body;

//   const sql = `
//     INSERT INTO employee_device_assignments
//     (employee_id, cpu_id, monitor_id, notebook_id, ups_id)
//     VALUES (?, ?, ?, ?, ?)
//   `;

//   db.query(sql, [employee_id, cpu_id, monitor_id, notebook_id, ups_id], (err, result) => {
//     if (err) {
//       console.error('Assignment error:', err);
//       return res.status(500).json({ error: 'Failed to assign devices' });
//     }
//     res.json({ message: 'Devices assigned successfully', id: result.insertId });
//   });
// });

// app.get('/assignments', (req, res) => {
//   const sql = `
//     SELECT 
//       e.name AS employee_name,
//       e.department,
//       cpu.serial_number AS cpu_sn,
//       mon.serial_number AS monitor_sn,
//       nb.serial_number AS notebook_sn,
//       ups.serial_number AS ups_sn
//     FROM employee_device_assignments a
//     JOIN employees e ON a.employee_id = e.id
//     LEFT JOIN devices cpu ON a.cpu_id = cpu.id
//     LEFT JOIN devices mon ON a.monitor_id = mon.id
//     LEFT JOIN devices nb ON a.notebook_id = nb.id
//     LEFT JOIN devices ups ON a.ups_id = ups.id
//   `;

//   db.query(sql, (err, results) => {
//     if (err) {
//       console.error('Fetch error:', err);
//       return res.status(500).json({ error: 'Failed to fetch assignments' });
//     }
//     res.json(results);
//   });
// });

// ตัวอย่าง API อื่น ๆ สามารถสร้างได้ตามนี้



const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
