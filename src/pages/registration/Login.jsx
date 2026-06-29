import  { useState, useContext, } from 'react';
import { Navigate,useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import MyContext from '../../context/MyContext';
import { toast } from 'react-toastify';
import Loader from '../../Components/productCard/loader/Loader';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase/FirebaseConfig';



function Login() {
  // 2. Destructure context tracking elements simultaneously to protect against undefined method crashes
  const context = useContext(MyContext);
  const { mode, loading, setLoading } = context;
  const isDark = mode === 'dark';

  const navigate = useNavigate();
  

  // Form states tracking values
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (email === "" || password === "") {
      return toast.error("All fields are required");
    }

    setLoading(true);

    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      localStorage.setItem('user', JSON.stringify(result.user));
      toast.success("Login Successful! Welcome back 🎉");
      
      // Clear forms
      setEmail("");
      setPassword("");
      setLoading(false);
      navigate('/'); 

    } catch (error) {
      console.error("Authentication Core Failure:", error);
      // Clean up common ugly technical raw exception strings for clean presentation
      toast.error(error.message.replace("Firebase: ", ""));
      setLoading(false);
    }
  };

  return (
    <div className={`flex justify-center items-center h-screen px-4 transition-colors duration-300 ${
      isDark ? 'bg-zinc-950' : 'bg-gray-50'
    }`}> {loading && <Loader/>}
      {/* Structural Card Surface Container */}
      <div className={`w-full max-w-md p-8 rounded-2xl border transition-all duration-300 shadow-xl ${
        isDark 
          ? 'bg-zinc-900/60 border-zinc-800 text-white backdrop-blur-md' 
          : 'bg-white border-gray-200 text-gray-900'
      }`}>
        
        {/* Header Branding section */}
        <div className="mb-8 text-center">
          <h1 className={`text-3xl font-black tracking-tight mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Welcome Back
          </h1>
          <p className={`text-sm ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>
            Please enter your login details below
          </p>
        </div>

        {/* Form Execution Handler */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input Node */}
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>
              Email Address
            </label>
            <input 
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl font-medium outline-none transition-all border ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20' 
                  : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="name@example.com"
              required
            />
          </div>

          {/* Password Input Node */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className={`block text-xs font-bold uppercase tracking-wider ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>
                Password
              </label>
              <a href="#" className="text-xs font-bold text-[#4f46e5] hover:underline">
                Forgot password?
              </a>
            </div>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl font-medium outline-none transition-all border ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20' 
                  : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="••••••••"
              required
            />
          </div>

          {/* Core Interactive Action Button */}
          <div className="pt-2">
            
            <button
              type="submit"
              className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/20 transform active:scale-[0.98] transition-all duration-150"
            >
              Sign In
              
            </button>
          </div>
        </form>

        {/* Footer Redirection Strip */}
        <div className="mt-8 text-center">
          <p className={`text-sm font-medium ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>
            Don't have an account?{' '}
            <Link 
              className="text-[#4f46e5] hover:text-[#4338ca] font-bold hover:underline ml-1" 
              to="/signup"
            >
              Sign up
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;