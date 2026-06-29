import  { useContext } from 'react';
import MyContext from '../../context/MyContext';

function Track() {
  const context = useContext(MyContext);
  const { mode } = context;
  const isDark = mode === 'dark';

  // Configured data matrix to keep the JSX dry, organized, and clean
  const trackItems = [
    {
      id: 1,
      title: "Premium T-Shirts",
      desc: "Our T-Shirts are crafted from 100% premium combed cotton for ultimate comfort.",
      icon: (
        <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Free Shipping",
      desc: "Enjoy zero delivery charges. We ship all across India completely on us.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Exciting Offers",
      desc: "Unlock premium rewards, exclusive member events, and deep seasonal discounts.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 8.25H9m6 3H9m3 6l-3-3h1.5a3 3 0 100-6M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <section className={`py-16 px-4 transition-colors duration-300 ${isDark ? "bg-zinc-900 text-zinc-100" : "bg-gray-50 text-gray-800"}`}>
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading Header Layout */}
        <div className="text-center mb-12">
          <h2 className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${isDark ? "text-white" : "text-gray-950"}`}>
            Why Shop With Us?
          </h2>
          <p className={`mt-3 max-w-2xl mx-auto text-base ${isDark ? "text-zinc-400" : "text-gray-600"}`}>
            We provide a high-tier shopping experience with features built completely around customer satisfaction.
          </p>
        </div>

        {/* Feature Cards Flex/Grid Layer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trackItems.map((item) => (
            <div
              key={item.id}
              className={`group relative flex flex-col p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 ${
                isDark 
                  ? "bg-zinc-800/50 border-zinc-700/60 shadow-xl hover:bg-zinc-800" 
                  : "bg-white border-gray-200/80 shadow-md hover:shadow-xl"
              }`}
            >
              {/* Dynamic Gradient Accent Badge Container */}
              <div className={`flex items-center justify-center w-12 h-12 rounded-xl mb-5 transition-all duration-300 ${
                isDark 
                  ? "bg-gradient-to-br from-pink-500/20 to-violet-500/20 text-pink-400 group-hover:scale-110" 
                  : "bg-pink-50 text-pink-600 group-hover:scale-110"
              }`}>
                {item.icon}
              </div>

              {/* Title Text Content */}
              <h3 className={`text-xl font-bold mb-2 transition-colors ${isDark ? "text-white group-hover:text-pink-400" : "text-gray-900 group-hover:text-pink-600"}`}>
                {item.title}
              </h3>

              {/* Description Paragraph Block */}
              <p className={`text-sm leading-relaxed ${isDark ? "text-zinc-400" : "text-gray-600"}`}>
                {item.desc}
              </p>
              
              {/* Subtle Decorative Action Line Accent */}
              <div className={`mt-4 w-8 h-[2px] rounded transition-all duration-300 group-hover:w-16 ${
                isDark ? "bg-pink-500/50" : "bg-pink-600"
              }`} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Track;