import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../../components/inputs/Input.jsx'
import SpinnerLoader from '../../components/loader/SpinnerLoader.jsx'
import axiosInstance from '../../utils/axiosInstance.js'
import { API_PATHS } from '../../utils/apiPaths.js'

const CreateSessionForm = () => {
  const [formData, setFormdata] = useState({
    role: "",
    experience: "",
    topicsToFocus: "",
    description: "",
  })

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleChange = (key, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [key]: value,
    }))
  }

  const handleCreateSession = async (e) => {
    e.preventDefault();

    const { role, experience, topicsToFocus } = formData;

    if (!role || !experience || !topicsToFocus) {
      setError("Please fill all required fields.");
      return;
    }

    setError("");
    setIsLoading(true);

    try{
      //call AI api to generate questions
      const aiResponse = await axiosInstance.post(API_PATHS.AI.GENERATE_QUESTIONS,
        {
          role,
          experience,
          topicsToFocus,
          numberofQuestions:10,
        }
      );

      const genratedQuestions = aiResponse.data;

      const response = await axiosInstance.post(API_PATHS.SESSION.CREATE,{
        ...formData,
        questions: genratedQuestions,
      })

      if(response.data?.session?._id){
        navigate(`/interview-prep/${response.data?.session?._id}`)
      }
    }catch(error){
      if(error.response && error.response.data.message){
        setError(error.response.data.message);
      }else{
        setError("Something went wrong,please try again.");
      }
    }finally{
      setIsLoading(false);
    }
  }

  return (
    <div className='p-6 bg-white rounded-2xl shadow-lg w-full max-w-lg'>
      <h3 className='text-2xl font-bold text-blue-700 mb-2'>
        Start a New Interview
      </h3>
      <p className='text-blue-500 text-sm mb-6'>
        Fill out a few quick details and unlock your personalized set of interview questions!
      </p>

      <form onSubmit={handleCreateSession} className='space-y-4'>
        <Input
          value={formData.role}
          onChange={({ target }) => handleChange("role", target.value)}
          label="Target Role"
          placeholder="(e.g., Frontend dev, etc.)"
          type="text"
        />

        <Input
          value={formData.experience}
          onChange={({ target }) => handleChange("experience", target.value)}
          label="Years of experience"
          placeholder="(e.g., 1 year, 2 years, etc.)"
          type="number"
        />

        <Input
          value={formData.topicsToFocus}
          onChange={({ target }) => handleChange("topicsToFocus", target.value)}
          label="Topics to Focus on"
          placeholder="(e.g., React, Node, etc.)"
          type="text"
        />

        <Input
          value={formData.description}
          onChange={({ target }) => handleChange("description", target.value)}
          label="Description"
          placeholder="(Any specific notes or goals)"
          type="text"
        />

        {error && <p className='text-red-500 text-sm'>{error}</p>}

        <button
          type='submit'
          className='w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold py-3 rounded-lg shadow-md hover:from-blue-700 hover:to-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
          disabled={isLoading}
        >
           {isLoading && <SpinnerLoader size="w-5 h-5" />} Create Session
        </button>
      </form>
    </div>
  )
}

export default CreateSessionForm
