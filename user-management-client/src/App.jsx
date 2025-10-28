import { useState, useEffect } from 'react';
import './App.css';
import Users from './Users';
import AddUser from './AddUser';

function App() {
  const [users, setUser] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/users')
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(err => console.error(err));
  }, [users]);
  //console.log(users)

  return (
    <>
      <h1>Users Info</h1>
      <Users users={users}></Users>
      <AddUser users={users} setUser={setUser}></AddUser>
    </>
  );
}

export default App;
