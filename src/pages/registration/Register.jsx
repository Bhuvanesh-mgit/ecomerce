import { useState, useContext } from 'react';
import { Link, Navigate } from 'react-router-dom';
import MyContext from '../../context/MyContext';
import { toast } from 'react-toastify';
import Loader from '../../Components/productCard/loader/Loader';

// Core SDK function hooks from Firebase
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { auth, fireDB } from '../../firebase/FirebaseConfig';

function Signup() {
  const context = useContext(MyContext);
  const { mode, loading, setLoading } = context;
  const isDark = mode === 'dark';

  // Form states tracking layout
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Handles frontend validation and backend registration together
  const handleRegisterSubmit = async (e) => {
    e.preventDefault(); // Prevents page reload
    
    // Front-end Validation checks
    if (name === "" || email === "" || password === "") {
      return toast.error("All fields are required");
    }

    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters long");
    }

    setLoading(true);

    try {
      // Create user entry wrapper in Firebase Authentication
      const users = await createUserWithEmailAndPassword(auth, email, password);

      // Construct corresponding profile metadata object document map
      const userPayload = {
        name: name,
        uid: users.user.uid,
        email: users.user.email,
        time: Timestamp.now()
      };

      // Reference Collection folder path and push database profile document
      const userRef = collection(fireDB, "users");
      await addDoc(userRef, userPayload);
      
      toast.success("Signup Successful! 🎉");
      Navigate ("/login")
      
      // Reset input form elements state values
      setName("");
      setEmail("");
      setPassword("");
      setLoading(false);
      
    } catch (error) {
      console.error("Signup Authentication Failure:", error);
      toast.error(error.message.replace("Firebase: ", ""));
      setLoading(false);
    }
  };

  return (
    <div className={`flex justify-center items-center h-screen px-4 transition-colors duration-300 ${
      isDark ? 'bg-zinc-950' : 'bg-gray-50'
    }`}>
      {loading && <Loader />}
      
      {/* Structural Card Container */}
      <div className={`w-full max-w-md p-8 rounded-2xl border transition-all duration-300 shadow-xl ${
        isDark 
          ? 'bg-zinc-900/60 border-zinc-800 text-white backdrop-blur-md' 
          : 'bg-white border-gray-200 text-gray-900'
      }`}>
        
        {/* Header Branding section */}
        <div className="mb-6 text-center">
          <h1 className={`text-3xl font-black tracking-tight mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Create Account
          </h1>
          <p className={`text-sm ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>
            Join ShopHub today and start shopping
          </p>
        </div>

        {/* Unified Form Submission Link */}
        <form onSubmit={handleRegisterSubmit} className="space-y-4">
          
          {/* Full Name Input */}
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>
              Full Name
            </label>
            <input 
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl font-medium outline-none transition-all border ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20' 
                  : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="Your Name"
            />
          </div>

          {/* Email Input */}
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>
              Email Address
            </label>
            <input 
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl font-medium outline-none transition-all border ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20' 
                  : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="name@example.com"
            />
          </div>

          {/* Password Input */}
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>
              Password
            </label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl font-medium outline-none transition-all border ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20' 
                  : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="••••••••"
            />
          </div>

          {/* Core Submit Button */}
          <div className="pt-3">
            <button 
              type="submit"
              className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/20 transform active:scale-[0.98] transition-all duration-150"
            >
              Sign Up
            </button>
          </div>
        </form>

        {/* Footer Redirection Strip */}
        <div className="mt-6 text-center">
          <p className={`text-sm font-medium ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>
            Already have an account?{' '}
            <Link 
              className="text-[#4f46e5] hover:text-[#4338ca] font-bold hover:underline ml-1" 
              to="/login"
            >
              Log in
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Signup;