import  { useContext } from 'react';
import { 
  MdOutlineShoppingBag, 
  MdOutlineLocalShipping, 
  MdOutlinePeople, 
  MdOutlineAnalytics 
} from 'react-icons/md';
import MyContext from '../../context/MyContext';
import Layout from '../../Components/layout/Layout';
import DashboardTab from './DashBoardTab';


function Dashboard() {
  const { mode,product,order } = useContext(MyContext);

  const isDark = mode === 'dark';

  // 1. Centralized Data Structure to prevent duplicated boilerplate code
  const cardItems = [
    {
      id: 1,
      count:product ? product.length : 0,
      label: "Total Products",
      icon: <MdOutlineShoppingBag size={28} />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      count: order ? order.length:0,
      label: "Total Orders",
      icon: <MdOutlineLocalShipping size={28} />,
      color: "from-amber-500 to-orange-500"
    },
    {
      id: 3,
      count:order && order.length > 0 
    ? new Set(order.map(item => item.userid)).size 
    : 0,
      label: "Total Users",
      icon: <MdOutlinePeople size={28} />,
      color: "from-emerald-500 to-teal-500"
    },
    {
      id: 4,
      count: order && order.length > 0
    ? order.reduce((grandTotal, singleOrder) => {
        // 1. Sum up all product prices inside this order
        const orderItemsTotal = (singleOrder.cartItems || []).reduce(
          (subTotal, item) => subTotal + Number(item.price || 0), 
          0
        );
        
        // 2. Apply the flat ₹30 shipping charge if the order actually has items
        const shippingCharge = (singleOrder.cartItems || []).length > 0 ? 30 : 0;
        
        // 3. Add this order's full bill to the absolute grand total
        return grandTotal + orderItemsTotal + shippingCharge;
      }, 0)
    : 0,
      label: "Total Revenue", // Renamed from duplicate "Total Products" for realistic dashboard flow
      countPrefix: "₹",
      icon: <MdOutlineAnalytics size={28} />,
      color: "from-purple-500 to-indigo-500"
    }
  ];

  return (
    <Layout>
      <section className={`py-12 px-4 min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-gray-50 text-gray-800'
      }`}>
        <div className="max-w-7xl mx-auto">
          
          
          {/* Dashboard Welcome Header section */}
          <div className="mb-10 text-left">
            <h1 className={`text-3xl font-black tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Admin Control Panel
            </h1>
            <p className={`text-sm mt-1 font-medium ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>
              Overview statistics and overview operations management summary metrics
            </p>
          </div>

          {/* Grid Layout Stack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cardItems.map((item) => (
              <div
                key={item.id}
                className={`group relative flex flex-col p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  isDark 
                    ? 'bg-zinc-900/40 border-zinc-800/80 hover:bg-zinc-900/80 shadow-zinc-950/40' 
                    : 'bg-white border-gray-200/80 hover:shadow-gray-200/60'
                }`}
              >
                
                <div className="flex items-center justify-between mb-4">
                  {/* Dynamic Gradient Accent Badge Icon Container */}
                  <div className={`flex items-center justify-center w-12 h-12 rounded-xl text-white bg-gradient-to-br ${item.color} shadow-lg shadow-black/10 transition-transform group-hover:scale-110`}>
                    {item.icon}
                  </div>
                  
                  {/* Decorative background overlay count variant */}
                  <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                    isDark ? 'bg-zinc-800 text-zinc-400' : 'bg-gray-100 text-gray-500'
                  }`}>
                    Live
                  </span>
                </div>

                {/* Main Metric Output Display */}
                <div className="mt-2">
                  <h2 className={`text-4xl font-black tracking-tight mb-1 transition-colors ${
                    isDark ? 'text-white group-hover:text-purple-400' : 'text-gray-900 group-hover:text-purple-600'
                  }`}>
                    {item.countPrefix}{item.count}
                  </h2>
                  <p className={`text-sm font-semibold transition-colors ${
                    isDark ? 'text-zinc-400 group-hover:text-zinc-200' : 'text-gray-500 group-hover:text-gray-700'
                  }`}>
                    {item.label}
                  </p>
                </div>

                {/* Bottom line hover effect graphic wire */}
                <div className={`absolute bottom-0 left-6 right-6 h-[2px] rounded-t scale-x-0 transition-transform duration-300 group-hover:scale-x-100 bg-gradient-to-r ${item.color}`} />

              </div>
            ))}
          </div>

       <DashboardTab/>
        </div>
        
      </section>
      
    </Layout>
  );
}

export default Dashboard;