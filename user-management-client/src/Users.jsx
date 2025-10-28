import React from 'react';

const Users = ({users}) => {



    return (
        <div>
            <div>

            </div>
            <h1>Users {users.length}</h1>
            <div>
                {
                    users.map(user=><p key={user.id}>{user.email}</p>)
                }
            </div>

        </div>
    );
};

export default Users;