import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  // State
  const [employees, setEmployees] = useState([]);
  const [devices, setDevices] = useState([]);
  
  // ฟอร์มพนักงาน
  const [empName, setEmpName] = useState('');
  const [empDept, setEmpDept] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  
  // ฟอร์มอุปกรณ์
  const [deviceTypeId, setDeviceTypeId] = useState('1'); // default CPU Case
  const [serialNumber, setSerialNumber] = useState('');
  const [model, setModel] = useState('');

  const [licenses, setLicenses] = useState([]);
const [softwareName, setSoftwareName] = useState('Windows');
const [licenseTypeId, setLicenseTypeId] = useState('1');
const [licenseKey, setLicenseKey] = useState('');
const [licenseQty, setLicenseQty] = useState(1);
  
  // ดึงข้อมูลพนักงาน
  useEffect(() => {
    fetchEmployees();
    fetchDevices();
    fetchLicenses();
  }, []);
  
  const fetchEmployees = () => {
    axios.get('http://localhost:5000/employees')
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err));
  }

  const fetchLicenses = () => {
  axios.get('http://localhost:5000/licenses')
    .then(res => setLicenses(res.data))
    .catch(err => console.error(err));
};
  
  const fetchDevices = () => {
    axios.get('http://localhost:5000/devices')
      .then(res => setDevices(res.data))
      .catch(err => console.error(err));
  }
  
  // เพิ่มพนักงาน
  const addEmployee = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/employees', {
      name: empName,
      department: empDept,
      email: empEmail
    }).then(() => {
      setEmpName(''); setEmpDept(''); setEmpEmail('');
      fetchEmployees();
    });
  }
  
  // เพิ่มอุปกรณ์
  const addDevice = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/devices', {
      device_type_id: deviceTypeId,
      serial_number: serialNumber,
      model: model
    }).then(() => {
      setSerialNumber(''); setModel('');
      fetchDevices();
    });
  }
  
  return (
    <div style={{ padding: 20 }}>
      <h1>IT Equipment Management</h1>
      
      <section style={{ marginBottom: 40 }}>
        <h2>Employees</h2>
        <form onSubmit={addEmployee}>
          <input required placeholder="Name" value={empName} onChange={e => setEmpName(e.target.value)} />
          <input placeholder="Department" value={empDept} onChange={e => setEmpDept(e.target.value)} />
          <input type="email" placeholder="Email" value={empEmail} onChange={e => setEmpEmail(e.target.value)} />
          <button type="submit">Add Employee</button>
        </form>
        <ul>
          {employees.map(emp => (
            <li key={emp.id}>{emp.name} - {emp.department} - {emp.email}</li>
          ))}
        </ul>
      </section>
      
      <section>
        <h2>Devices</h2>
        <form onSubmit={addDevice}>
          <select value={deviceTypeId} onChange={e => setDeviceTypeId(e.target.value)}>
            <option value="1">CPU Case</option>
            <option value="2">Monitor</option>
            <option value="3">UPS</option>
            <option value="4">Notebook</option>
          </select>
          <input required placeholder="Serial Number" value={serialNumber} onChange={e => setSerialNumber(e.target.value)} />
          <input placeholder="Model" value={model} onChange={e => setModel(e.target.value)} />
          <button type="submit">Add Device</button>
        </form>
        <ul>
          {devices.map(dev => (
            <li key={dev.id}>{dev.device_type} - SN: {dev.serial_number} - Model: {dev.model} - Status: {dev.status}</li>
          ))}
        </ul>
      </section>

    </div>
  );
}

export default App;

