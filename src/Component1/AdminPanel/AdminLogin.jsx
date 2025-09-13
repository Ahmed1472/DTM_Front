import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '/images/logo.png'; // adjust path based on your structure

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = () => {
        if (email === 'admin@drivethrumedics.com' && password === 'admin123') {
            localStorage.setItem('isAdmin', 'true');
            navigate('/admin/dashboard');
        } else {
            alert('Incorrect email or password');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
            <div className="bg-white shadow-2xl rounded-xl w-full max-w-md p-8 space-y-6">
                {/* Logo & Brand */}
                <div className="flex flex-col items-center">
                    <img src={logo} alt="Drive Thru Medics Logo" className="w-25 h-10 mb-6" />
                    <h1 className="text-2xl font-bold text-PrimaryColor-0">Drive Thru Medics</h1>
                    <p className="text-sm text-gray-500">Admin Panel Login</p>
                </div>

                {/* Email Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                        type="email"
                        placeholder="admin@drivethrumedics.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Password Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input
                        type="password"
                        placeholder="Enter admin password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Submit Button */}
                <button
                    onClick={handleLogin}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200"
                >
                    Login
                </button>

                {/* Footer or Message */}
                <p className="text-xs text-center text-gray-400">© 2025 Drive Thru Medics. All rights reserved.</p>
            </div>
        </div>
    );
};

export default AdminLogin;
