import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './List.css';
import { useNavigate } from 'react-router-dom';

function FrontdeskList() {
  const [frontdesks, setFrontdesks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5080/api/Employees/by-department/' + encodeURIComponent("Front Desk"))
      .then(res => setFrontdesks(res.data))
      .catch(err => console.error('Error fetching frontdesk:', err));
  }, []);

  // Simple: just pass the name in state
  const handleClick = (name) => {
    navigate('/frontdesk-login', { state: { name } });
  };

  return (
    <div className="list-container">
      <div className="list-box">
        <h2>Frontdesk Department</h2>
        <ul>
          {frontdesks.length > 0 ? (
            frontdesks.map((fd, index) => (
              <li key={index} onClick={() => handleClick(fd.name)}>
                {fd.name}
              </li>
            ))
          ) : (
            <li>No frontdesk staff found.</li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default FrontdeskList;
