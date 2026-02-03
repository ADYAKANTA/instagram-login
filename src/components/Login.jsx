import React from "react";

const Login = () => {
    return (
        <div className="ig-bg">
            <div className="ig-card">

                <h1 className="ig-logo">Instagram</h1>

                <input
                    type="text"
                    placeholder="Phone number, username or email"
                    className="ig-input"
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="ig-input"
                />

                <button className="ig-btn">LOG IN</button>

                <p className="ig-signup-text">
                    If you don't have an account,
                    <span> sign up for Instagram</span>
                </p>

            </div>
        </div>
    );
};

export default Login;
