import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './List.css';
import { useNavigate } from 'react-router-dom';

function AdminList() {
  const [admins, setAdmins] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5080/api/Employees/by-department/Admin')
      .then(res => setAdmins(res.data))
      .catch(err => console.error('Error fetching admins:', err));
  }, []);

  
  const handleClick = (name) => {
    navigate('/admin-login', { state: { name } });
  };

  return (
    <div className="list-container">
      <div className="list-box">
        <h2>Admin Department</h2>
        <ul>
          {admins.length > 0 ? (
            admins.map((admin, index) => (
              <li key={index} onClick={() => handleClick(admin.name)}>
                {admin.name}
              </li>
            ))
          ) : (
            <li>No admins found.</li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default AdminList;
