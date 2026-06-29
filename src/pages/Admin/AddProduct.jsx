import React, { useContext } from 'react';
import MyContext from '../../context/MyContext'; 
import { toast } from 'react-toastify';

function AddProduct() {
  const context = useContext(MyContext);
  
  const { mode, products, setProducts, addProduct, loading } = context; 
  const isDark = mode === 'dark';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (addProduct) {
      addProduct(); 
    } else {
      toast.error("Add product function missing from state tree context.");
    }
  };

  return (
    <div className={`flex justify-center items-center min-h-screen px-4 transition-colors duration-300 ${
      isDark ? 'bg-zinc-950' : 'bg-gray-50'
    }`}>
      {/* Central Glassmorphism Card Element */}
      <div className={`w-full max-w-md p-8 rounded-2xl border transition-all duration-300 shadow-xl ${
        isDark 
          ? 'bg-zinc-900/60 border-zinc-800 text-white backdrop-blur-md' 
          : 'bg-white border-gray-200 text-gray-900'
      }`}>
        
        {/* Form Title Section Header */}
        <div className="mb-6 text-center">
          <h1 className={`text-2xl font-black tracking-tight mb-1.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Add Product
          </h1>
          <p className={`text-xs font-medium ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>
            Register a brand new item into your digital inventory catalog
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <input 
              type="text"
              name="title"
              value={products?.title || ""}
              onChange={(e) => setProducts({ ...products, title: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium outline-none border transition-all ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20' 
                  : 'bg-gray-100 border-gray-250 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="Product title"
              required
            />
          </div>

          {/* Price Field Box */}
          <div>
            <input 
              type="text"
              name="price"
              value={products?.price || ""}
              onChange={(e) => setProducts({ ...products, price: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium outline-none border transition-all ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20' 
                  : 'bg-gray-100 border-gray-250 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="Product price"
              required
            />
          </div>

          {/* ImageUrl Field Box */}
          <div>
            <input 
              type="text"
              name="imageUrl"
              value={products?.imageUrl || ""}
              onChange={(e) => setProducts({ ...products, imageUrl: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium outline-none border transition-all ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20' 
                  : 'bg-gray-100 border-gray-250 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="Product imageUrl"
              required
            />
          </div>

          {/* Category Field Box */}
          <div>
            <input 
              type="text"
              name="category"
              value={products?.category || ""}
              onChange={(e) => setProducts({ ...products, category: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium outline-none border transition-all ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20' 
                  : 'bg-gray-100 border-gray-250 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="Product category"
              required
            />
          </div>

          {/* Description Textarea Field Box */}
          <div>
            <textarea 
              rows="4" 
              name="description"
              value={products?.description || ""}
              onChange={(e) => setProducts({ ...products, description: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium outline-none border resize-none transition-all ${
                isDark 
                  ? 'bg-zinc-800/80 border-zinc-700 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20' 
                  : 'bg-gray-100 border-gray-250 text-gray-900 placeholder-gray-400 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10'
              }`}
              placeholder="Product description details..."
              required
            />
          </div>

          {/* Operational Commit Button Action */}
          <div className="pt-2">
            <button 
              type="submit"
              disabled={loading} // Prevents double submissions if clicked while writing to Firestore
              className={`w-full text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all duration-150 text-sm transform active:scale-[0.98] ${
                loading 
                  ? 'bg-indigo-400 cursor-not-allowed' 
                  : 'bg-[#4f46e5] hover:bg-[#4338ca] shadow-indigo-600/20'
              }`}
            >
              {loading ? "Adding Product..." : "Add Product"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddProduct;