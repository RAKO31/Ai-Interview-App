import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/userContext";
import ProfileInfoCard from "../components/cards/ProfileInfoCard"; // ✅ Import your profile card
import Modal from "../components/loader/Modal.jsx"; // ✅ Import your modal component
import Login from "./Auth/Login.jsx"; // ✅ Import your login component
import { LuSparkles } from "react-icons/lu";
import Signup from "./Auth/Signup.jsx";


export default function LandingPage() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [currentPage, setCurrentPage] = useState("login");

  const handleCTA = () => { 
    if(!user){
      setOpenAuthModal(true);
    } else{
      navigate("/dashboard");
    }
  };

  return (
    <>
      <div className="relative min-h-screen bg-white overflow-hidden">
        {/* Blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob1"></div>
        <div className="absolute -top-20 -right-32 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob2"></div>
        <div className="absolute top-80 left-20 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob3"></div>

        {/* Header */}
        <header className="relative z-10 w-full p-6 flex justify-between items-center mb-2">
          <h1 className="text-2xl font-bold text-blue-700">Interview Prep AI</h1>
          {user ? <ProfileInfoCard/> : <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            onClick={() => setOpenAuthModal(true)}
          >
            Login/Sign Up
          </button>}
        </header>

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 mt-10">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
            <LuSparkles className="w-4 h-4" /> AI Powered
          </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 leading-tight mb-6">
            Ace Your Interviews with <br />
            <span className="text-blue-600 font-extrabold text-5xl sm:text-6xl">
              AI Powered
            </span>{" "}
            Learning
          </h1>

          <div className="max-w-2xl">
            <p className="text-lg text-gray-600 mb-6">
              Get personalized interview questions based on your job title and practice with realistic simulations.
            </p>
            <button
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transform hover:-translate-y-0.5 transition-all duration-200"
              onClick={handleCTA}
            >
              🚀 Get Started
            </button>
          </div>
        </div>

        {/* Features */}
        <section className="relative z-10 px-6 py-12 bg-gray-50">
          <div className="max-w-5xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
            {[
              {
                title: "AI-Powered Questions",
                desc: "Get personalized questions based on any job title.",
              },
              {
                title: "Realistic Simulations",
                desc: "Practice with realistic question formats to improve confidence.",
              },
              {
                title: "Simple & Fast",
                desc: "Just enter your job role, and get questions instantly.",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-lg shadow hover:shadow-lg hover:border-2 hover:border-transparent hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition"
              >
                <h3 className="text-xl font-semibold mb-2 text-blue-600">
                  {f.title}
                </h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 text-center text-sm text-gray-600 py-4 sm:py-6">
          © {new Date().getFullYear()} PrepAI. All rights reserved.
        </footer>
      </div>

      <Modal
          isOpen={openAuthModal}
          onClose={() => {
            setOpenAuthModal(false);
            setCurrentPage("login");
          }
          } 
          hideHeader
      >
        
          <div>
            {currentPage === "login" && (
              <Login setCurrentPage={setCurrentPage}/>
            )}
            {currentPage === "signup" && (
              <Signup setCurrentPage={setCurrentPage}/>
            )}
          </div>
      </Modal>
    </>
  );
}
