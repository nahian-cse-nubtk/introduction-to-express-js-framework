import React from 'react';

const AddUser = ({users,setUser}) => {

    const handleAddUser =(e)=>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;

        const newUser = {
            name,
            email
        }
        //console.log(newUser);

        fetch('http://localhost:3000/users',{
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newUser)
        })
        .then(res=>res.json())
        .then(data=>setUser([...users,data]))
    }

    return (
        <div>
            <h1>Add user</h1>
            <form onSubmit={handleAddUser}>
                <input type="text" name='name' placeholder='name'/>
                <br />
                <input type="email" name="email" placeholder='email' />
                <br />
                <input type="submit" value="submit" />
            </form>

        </div>
    );
};

export default AddUser;