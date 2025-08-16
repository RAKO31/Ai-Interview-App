import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/inputs/Input';
import ProfilePhotoSelector from '../../components/inputs/ProfilePhotoSelector';
import { validateEmail } from '../../utils/helper';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { uploadImage } from '../../utils/uploadImage'
import { UserContext } from '../../context/userContext';

function Signup({ setCurrentPage }) {
  const [profilePic, setProfilePic] = useState(null);
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const { updateUser } = useContext(UserContext); 
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErr(null);

    let profileImageUrl = "";

    if (!validateEmail(email)) {
      setErr('Please enter a valid email address');
      return;
    }

    if (!fullname || !email || password.length < 8) {
      setErr('Please fill all fields correctly (password min 8 chars)');
      return;
    }

    setLoading(true);
    try {
      if(profilePic){
        const imgUploadRes = await uploadImage(profilePic);
        profileImageUrl = imgUploadRes.imageUrl || "";
      }
      
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        name: fullname,
        email,
        password,
        profileImageUrl,
      });

      const { token } = response.data;

      if (token) {
        localStorage.setItem('token', token);
        updateUser(response.data);
        navigate('/dashboard');
      }

    } catch (error) {
      setErr(error?.response?.data?.message || 'Signup failed, try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-2xl font-semibold text-gray-800 mb-2">Create an Account</h3>
      <p className="text-gray-600 mb-6">Join us today by entering your details</p>

      <form onSubmit={handleSignUp} className="space-y-4">
        <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />

        <Input
          type="text"
          value={fullname}
          onChange={(e) => setFullname(e.target.value)}
          label="Full Name"
          placeholder="John"
        />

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

        <button
          type="submit"
          disabled={loading}
          className={`w-full ${
            loading ? 'opacity-70 cursor-not-allowed' : ''
          } bg-gradient-to-r from-[#FF9324] to-[#e99a4b] text-sm font-semibold text-white py-2 px-4 rounded hover:opacity-90 transition`}
        >
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>

        <p className="text-sm text-center text-gray-600">
          Already have an account?{' '}
            <button
              type="button"
              onClick={() => setCurrentPage("login")}
              className="text-blue-600 hover:underline"
            >
              Log In
            </button>
        </p>
      </form>
    </div>
  );
}

export default Signup;
