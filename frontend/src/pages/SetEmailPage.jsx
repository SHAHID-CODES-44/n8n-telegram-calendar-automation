import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./SetEmailPage.css";

const SetEmailPage = () => {
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Extra check to prevent users from just typing spaces
        if (!email.trim()) return;

        // Runs ONLY when the email field is valid and filled
        navigate('/ChatPage');
    };

    return (
        <div className="main-container">
            <div className="middle-box">
                {/* Wrap the input and button INSIDE the form */}
                <form onSubmit={handleSubmit}>
                    <h1 className='middle-section-title'>Set Up Your Email</h1>
                    <p>Add Email</p>
                    <input
                        className='email-inp'
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <br />
                    <button className="confir-btn" type="submit">
                        Confirm & Proceed
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SetEmailPage;
