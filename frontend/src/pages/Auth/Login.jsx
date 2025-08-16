import React, {  useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/inputs/Input';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import Signup from './Signup';
import { validateEmail } from '../../utils/helper';
import { UserContext } from '../../context/userContext';

function Login({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState(null);

  const {updateUser} = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if(!validateEmail(email)) {
      setErr('Please enter a valid email address');
      return;
    } 

    if(!password){
      setErr('Please enter your password');
      return;
    }

    setErr("");
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, { email, password });

      const { token } = response.data;

      if (token) {
        localStorage.setItem('token', token);
        updateUser(response.data);
        navigate('/dashboard');
      }

    } catch (error) {
      if (error.response?.data?.message) setErr(error.response.data.message);
      else setErr('Login failed. Try again.');
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-2xl font-semibold text-gray-800 mb-2">Welcome Back</h3>
      <p className="text-gray-600 mb-6">Please enter your details to log in</p>

      <form onSubmit={handleLogin} className="space-y-4">
        <Input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          label="Email Address"
          placeholder="john@example.com"
        />
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          label="Password"
          placeholder="Min 8 characters"
        />
        {err && <p className="text-red-500 text-sm">{err}</p>}
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
          Login
        </button>

        <p className="text-sm text-center text-gray-600 mt-2">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={()=> setCurrentPage("signup")}
            className="text-blue-600 hover:underline"
          >
            Sign Up
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;

