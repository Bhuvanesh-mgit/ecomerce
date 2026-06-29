import React, { useContext, useState, useEffect } from 'react';
import MyContext from '../../context/MyContext';

function Filter() {
  const context = useContext(MyContext);
  const { 
    mode, 
    searchkey, setSearchkey, 
    setFilterType, 
    setFilterPrice,
    resetFilters 
  } = context;

  const isDark = mode === 'dark';

  // Local staging states for text inputs and dropdowns
  const [localSearch, setLocalSearch] = useState(searchkey);
  const [localType, setLocalType] = useState('');
  const [localPrice, setLocalPrice] = useState('');

  // Sync local state if global reset occurs
  useEffect(() => {
    setLocalSearch(searchkey);
    if(searchkey === '') {
      setLocalType('');
      setLocalPrice('');
    }
  }, [searchkey]);

  // Handles updating global filters when clicking "Search" or "Apply Filters"
  const handleApplyFilters = (e) => {
    if (e) e.preventDefault(); // Prevent form submission reloads
    setSearchkey(localSearch); // Pushes search input globally
    setFilterType(localType);   // Pushes category globally
    setFilterPrice(localPrice); // Pushes price globally
  };

  // Reset flush handler
  const handleReset = () => {
    setLocalSearch('');
    setLocalType('');
    setLocalPrice('');
    resetFilters(); 
  };

  return (
    <div className='container mx-auto px-4 mt-10'>
      <div 
        className="p-5 rounded-2xl drop-shadow-xl border transition-all"
        style={{
          backgroundColor: isDark ? '#282c34' : '#ffffff',
          color: isDark ? 'white' : '#111827',
          borderColor: isDark ? '#374151' : '#e5e7eb'
        }}
      >
        {/* Search Input Bar with Right-Side Dedicated Search Button */}
        <form onSubmit={handleApplyFilters} className="flex gap-2 w-full">
          <div className="relative flex items-center flex-grow">
            <div className="absolute left-3 pointer-events-none opacity-50">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.8898 15.0493L11.8588 11.0182C11.7869 10.9463 11.6932 10.9088 11.5932 10.9088H11.2713C12.3431 9.74952 12.9994 8.20272 12.9994 6.49968C12.9994 2.90923 10.0901 0 6.49968 0C2.90923 0 0 2.90923 0 6.49968C0 10.0901 2.90923 12.9994 6.49968 12.9994C8.20272 12.9994 9.74952 12.3431 10.9088 11.2744V11.5932C10.9088 11.6932 10.9495 11.7869 11.0182 11.8588L15.0493 15.8898C15.1961 16.0367 15.4336 16.0367 15.5805 15.8898L15.8898 15.5805C16.0367 15.4336 16.0367 15.1961 15.8898 15.0493ZM6.49968 11.9994C3.45921 11.9994 0.999951 9.54016 0.999951 6.49968C0.999951 3.45921 3.45921 0.999951 6.49968 0.999951C9.54016 0.999951 11.9994 3.45921 11.9994 6.49968C11.9994 9.54016 9.54016 11.9994 6.49968 11.9994Z" />
              </svg>
            </div>
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)} // Local storage copy only (no live filtering)
              placeholder="Enter product keyword..."
              className="pl-10 pr-4 py-3 w-full rounded-xl border outline-none text-sm transition-all" 
              style={{ 
                backgroundColor: isDark ? 'rgb(64 66 70)' : '#f3f4f6', 
                color: isDark ? 'white' : '#111827', 
              }} 
            />
          </div>
          
          {/* 🟢 RIGHT-SIDE SEARCH BUTTON */}
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md transition-all active:scale-95 whitespace-nowrap"
          >
            Search
          </button>
        </form>

        {/* Filter Details Subbar Header */}
        <div className="flex items-center justify-between mt-5 border-b pb-2 dark:border-zinc-700/60">
          <p className="font-extrabold text-xs uppercase tracking-wider opacity-60">Staged Options Matrix</p>
          <button 
            type="button"
            onClick={handleReset} 
            className="text-xs font-bold text-red-500 hover:text-red-400 transition-colors"
          >
            Reset Filters
          </button>
        </div>

        {/* Dropdowns Selection Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 items-end">
          
          <div>
            <label htmlFor="filter-type" className="block text-[10px] uppercase font-bold mb-1 opacity-50">Category</label>
            <select 
              id="filter-type"
              value={localType}
              onChange={(e) => setLocalType(e.target.value)}
              className="px-4 py-3 w-full rounded-xl border-transparent outline-none text-sm font-semibold cursor-pointer" 
              style={{ backgroundColor: isDark ? 'rgb(64 66 70)' : '#f3f4f6', color: isDark ? 'white' : '#111827' }}
            >
              <option value="">All Categories</option>
              <option value="jacket">Jacket</option>
              <option value="shirt">Shirt</option>
              <option value="mobile">Mobile</option>
              <option value="apparel">Apparel</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-price" className="block text-[10px] uppercase font-bold mb-1 opacity-50">Max Budget Price</label>
            <select 
              id="filter-price"
              value={localPrice}
              onChange={(e) => setLocalPrice(e.target.value)}
              className="px-4 py-3 w-full rounded-xl border-transparent outline-none text-sm font-semibold cursor-pointer" 
              style={{ backgroundColor: isDark ? 'rgb(64 66 70)' : '#f3f4f6', color: isDark ? 'white' : '#111827' }}
            >
              <option value="">Any Price</option>
              <option value="100">Under ₹100</option>
              <option value="500">Under ₹500</option>
              <option value="1000">Under ₹1000</option>
              <option value="5000">Under ₹5000</option>
            </select>
          </div>

          {/* Trigger Button updates both search strings and dropdown selectors all at once */}
          <div>
            <button
              type="button"
              onClick={handleApplyFilters}
              className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md transition-all active:scale-[0.98]"
            >
              Apply All Filters
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Filter;