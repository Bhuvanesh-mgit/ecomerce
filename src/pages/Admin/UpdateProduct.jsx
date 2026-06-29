import React, { useState, useContext } from 'react';
import MyContext from '../../context/MyContext'; // Adjust path if it is MyContext
import { toast } from 'react-toastify';
import { fireDB } from '../../firebase/FirebaseConfig';
import { doc, setDoc, Timestamp } from 'firebase/firestore';

function UpdateProduct() {
  const context = useContext(MyContext);
  const { mode ,products,loading,setLoading,setProducts} = context;
  const isDark = mode === 'dark';

  // 1. Unified structural object state for form metrics
  const [productData, setProductData] = useState({
    title: "",
    price: '',
    imageurl: '',
    category: '',
    description: ''
  });
const handleInputChange = (e) => {
    const { name, value } = e.target;
        setProducts((prev) => ({ 
      ...prev, 
      [name]: value 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!products.title?.trim() || !products.price?.trim() || !products.imageUrl?.trim() || !products.category?.trim() || !products.description?.trim()) {
      return toast.error('Please fill all fields');
    }

    if (typeof setLoading === 'function') setLoading(true);

    try {
      // Targets the document matching the current items ID key
      const productDocRef = doc(fireDB, "products", products.id);
      
      await setDoc(productDocRef, {
        title: products.title,
        price: products.price,
        imageUrl: products.imageUrl, // Matched state casing parameters
        category: products.category,
        description: products.description,
        time: Timestamp.now(),
        date: new Date().toLocaleString("en-US", { month: "short", day: "2-digit", year: "numeric" })
      });

      toast.success("Product Successfully Updated 🎊");
      
      // Graceful programmatic redirect after database updates finish saving
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 800);

    } catch (error) {
      console.error("Firestore update failed:", error);
      toast.error("Failed to commit changes to database");
    } finally {
      if (typeof setLoading === 'function') setLoading(false);
    }
  };

  return (
    <div className={`flex justify-center items-center min-h-screen px-4 transition-colors duration-300 ${
      isDark ? 'bg-zinc-950' : 'bg-gray-50'
    }`}>
      {/* Container Box Card Frame */}
      <div className={`w-full max-w-md p-8 rounded-2xl border transition-all duration-300 shadow-xl ${
        isDark 
          ? 'bg-zinc-900/60 border-zinc-800 text-white backdrop-blur-md' 
          : 'bg-white border-gray-200 text-gray-900'
      }`}>
        
        {/* Form Title Header */}
        <div className="mb-6 text-center">
          <h1 className={`text-2xl font-black tracking-tight mb-1.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Update Product
          </h1>
          <p className={`text-xs font-medium ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>
            Modify the administrative registry details below
          </p>
        </div>

        {/* Functional Form Loop */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Title Field Input */}
          <div>
            <input 
              type="text"
              name="title"
              value={products?.title || ""} // 🟢 DATA RETRIEVED FROM CONTEXT
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium outline-none border transition-all ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20' 
                  : 'bg-gray-100 border-gray-250 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="Product title"
              required
            />
          </div>

          {/* Price Field Input */}
          <div>
            <input 
              type="text"
              name="price"
              value={products?.price || ""} // 🟢 DATA RETRIEVED FROM CONTEXT
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium outline-none border transition-all ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20' 
                  : 'bg-gray-100 border-gray-250 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="Product price"
              required
            />
          </div>

          {/* ImageUrl Field Input */}
          <div>
            <input 
              type="text"
              name="imageUrl" // 🟢 FIXED: Capitalized U to match Firestore schema
              value={products?.imageUrl || ""} // 🟢 DATA RETRIEVED FROM CONTEXT
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium outline-none border transition-all ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20' 
                  : 'bg-gray-100 border-gray-250 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="Product imageUrl"
              required
            />
          </div>

          {/* Category Field Input */}
          <div>
            <input 
              type="text"
              name="category"
              value={products?.category || ""} // 🟢 DATA RETRIEVED FROM CONTEXT
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium outline-none border transition-all ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20' 
                  : 'bg-gray-100 border-gray-250 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="Product category"
              required
            />
          </div>

          {/* Description Field Input Area */}
          <div>
            <textarea 
              rows="4" 
              name="description"
              value={products?.description || ""} // 🟢 DATA RETRIEVED FROM CONTEXT
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium outline-none border resize-none transition-all ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20' 
                  : 'bg-gray-100 border-gray-250 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="Product description..."
              required
            />
          </div>

          {/* Actions Submission Element Block */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className={`w-full text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all duration-150 text-sm transform active:scale-[0.98] ${
                loading 
                  ? 'bg-indigo-400 cursor-not-allowed' 
                  : 'bg-[#4f46e5] hover:bg-[#4338ca] shadow-indigo-600/20'
              }`}
            >
              {loading ? "Saving Changes..." : "Update Product"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default UpdateProduct