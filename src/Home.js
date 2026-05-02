import React from 'react';

function Home({ userName, setUserName }) {
    return (
        <div>
            <h2>Home Page</h2>
            <p>Welcome to the practial exam app!</p>



            <label>Enter your name: </label>
            <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Type here..."
            />
        </div>
    );
}

export default Home;