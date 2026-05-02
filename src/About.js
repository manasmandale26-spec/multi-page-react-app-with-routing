import React from 'react';

function About({ userName }) {
    return (
        <div>
            <h2>About Page</h2>
            <p>
                {userName
                    ? `Hello, ${userName}! Your state management is working.` 
                    : 'You have not entered a name yet. Go back to Home!'}
            </p>
        </div>
    );
}

export default About;