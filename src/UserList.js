// src/UserList.js
import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>List of Users</h2>
      <ul style={styles.list}>
        {listOfUser.map((user) => (
          <li key={user.id} style={styles.listItem}>
            <strong>{user.name}</strong> <br />
            📧 {user.email} <br />
            📍 {user.address.city}
          </li>
        ))}
      </ul>
    </div>
  );
};

// Simple inline styling
const styles = {
  container: { padding: "20px", fontFamily: "Arial, sans-serif" },
  title: { color: "#2c3e50" },
  list: { listStyleType: "none", padding: 0 },
  listItem: {
    background: "#ecf0f1",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px",
  },
};

export default UserList;
