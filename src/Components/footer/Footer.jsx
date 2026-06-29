import { useContext } from 'react';
import { Link } from 'react-router-dom';
import MyContext from '../../context/MyContext';

export default function Footer() {
  const { mode } = useContext(MyContext);
  const isDark = mode === 'dark';

  // Consolidated semantic style maps to remove inline pollution
  const theme = {
    footerBg: isDark ? "bg-zinc-900 text-zinc-300" : "bg-gray-100 text-gray-600",
    bottomBarBg: isDark ? "bg-zinc-950 text-zinc-400" : "bg-gray-200 text-gray-500",
    titleText: isDark ? "text-white" : "text-gray-900",
    linkText: isDark ? "text-zinc-400 hover:text-white" : "text-gray-600 hover:text-gray-900",
    // Logo color set to exactly #4f46e5 (text-[#4f46e5])
    logoText: "text-[#4f46e5]",
    // Website link color set to clean blue (text-blue-600)
    webLinkText: "text-blue-600 hover:text-blue-500"
  };

  return (
    <footer className={`body-font transition-colors duration-300 ${theme.footerBg}`}>
      {/* Primary Links Grid Container */}
      <div className="container px-5 py-16 mx-auto">
        <div className="flex flex-wrap md:text-left text-center order-first justify-between gap-y-10">
          
          {/* Column 1: Categories */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className={`title-font font-bold tracking-widest text-xs mb-4 uppercase ${theme.titleText}`}>
              Categories
            </h2>
            <nav className="list-none space-y-2.5">
              <li>
                <Link to="/" className={`text-sm font-medium transition-colors ${theme.linkText}`}>Home</Link>
              </li>
              <li>
                <Link to="/order" className={`text-sm font-medium transition-colors ${theme.linkText}`}>Order</Link>
              </li>
              <li>
                <Link to="/local" className={`text-sm font-medium transition-colors ${theme.linkText}`}>Local For Vocal</Link>
              </li>
              <li>
                <Link to="/cart" className={`text-sm font-medium transition-colors ${theme.linkText}`}>Cart</Link>
              </li>
            </nav>
          </div>

          {/* Column 2: Customer Service */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className={`title-font font-bold tracking-widest text-xs mb-4 uppercase ${theme.titleText}`}>
              Customer Service
            </h2>
            <nav className="list-none space-y-2.5">
              <li>
                <Link to="/policy" className={`text-sm font-medium transition-colors ${theme.linkText}`}>Return Policy</Link>
              </li>
              <li>
                <Link to="/about" className={`text-sm font-medium transition-colors ${theme.linkText}`}>About</Link>
              </li>
              <li>
                <Link to="/contact" className={`text-sm font-medium transition-colors ${theme.linkText}`}>Contact Us</Link>
              </li>
            </nav>
          </div>

          {/* Column 3: Services */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className={`title-font font-bold tracking-widest text-xs mb-4 uppercase ${theme.titleText}`}>
              Services
            </h2>
            <nav className="list-none space-y-2.5">
              <li>
                <Link to="/privacy" className={`text-sm font-medium transition-colors ${theme.linkText}`}>Privacy Policy</Link>
              </li>
            </nav>
          </div>

          {/* Column 4: Secure Payment Seals */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4 flex flex-col items-center md:items-start">
            <h2 className={`title-font font-bold tracking-widest text-xs mb-4 uppercase ${theme.titleText}`}>
              Secure Payments
            </h2>
            <img 
              src="https://ecommerce-sk.vercel.app/pay.png" 
              alt="Supported Payment Gateways" 
              className="w-full max-w-[250px] object-contain object-left filter dark:brightness-95"
            />
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Social Assets Strip */}
      <div className={`transition-colors duration-300 ${theme.bottomBarBg}`}>
        <div className="container px-5 py-4 mx-auto flex items-center sm:flex-row flex-col justify-between">
          
          <div className="flex items-center sm:justify-start justify-center">
            <Link to="/" className="flex items-center">
              <h1 className={`text-xl font-black tracking-tight ${theme.logoText}`}>
                ShopHub
              </h1>
            </Link>
            <p className="text-xs sm:ml-6 sm:mt-0 mt-2 sm:border-l sm:border-zinc-400/30 sm:pl-6">
              © {new Date().getFullYear()} ShopHub — 
              <a href="https://www.ShopHub.com" rel="noopener noreferrer" className={`ml-1 font-medium transition-colors ${theme.webLinkText}`} target="_blank">
                www.ShopHub.com
              </a> 
            </p>
          </div>

          {/* SVG Social Vector Node Stack */}
          <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start space-x-3 text-zinc-500 dark:text-zinc-400">
            <a href="#" className="hover:text-blue-600 transition-colors" aria-label="Facebook Link">
              <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors" aria-label="X (Twitter) Link">
              <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors" aria-label="Instagram Link">
              <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} className="w-5 h-5" viewBox="0 0 24 24">
                <rect width={20} height={20} x={2} y={2} rx={5} ry={5} />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" />
              </svg>
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors" aria-label="LinkedIn Link">
              <svg fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={0} className="w-5 h-5" viewBox="0 0 24 24">
                <path stroke="none" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx={4} cy={4} r={2} stroke="none" />
              </svg>
            </a>
          </span>

        </div>
      </div>
    </footer>
  );
}