import React, { useContext } from 'react';
import MyContext from '../context/MyContext';
import Layout from '../Components/layout/Layout';
import Loader from '../Components/productCard/loader/Loader';

function Order() {
  // 1. Fetch from localStorage safely
  const user = JSON.parse(localStorage.getItem('user'));

  // 2. Use optional chaining (?.) to prevent crashing if user is logged out
  const userUid = user?.user?.uid || user?.uid;
  const userEmail = user?.user?.email || user?.email;

  const context = useContext(MyContext);
  const { mode, loading, order } = context;
  const isDark = mode === 'dark';

  // Filter orders that belong to the currently logged-in user
  const userOrders = order ? order.filter(obj => obj.userid === userUid) : [];

  return (
    <Layout>
      {loading && <Loader />}
      
      {userOrders.length > 0 ? (
        <div className="h-full pt-10 pb-12 space-y-8">
          {userOrders.map((singleOrder, orderIndex) => {
            return (
              <div 
                key={singleOrder.id || orderIndex} 
                className="mx-auto max-w-5xl px-6 xl:px-0"
              >
                {/* 🟢 ORDER CARD META BOX HEADER (Displays the Order Document ID) */}
                <div 
                  className="mb-3 p-4 rounded-xl border flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 text-xs transition-all"
                  style={{ 
                    backgroundColor: isDark ? '#1f2229' : '#f9fafb', 
                    color: isDark ? '#9ca3af' : '#4b5563',
                    borderColor: isDark ? '#374151' : '#e5e7eb'
                  }}
                >
                  <div>
                    <span className="font-semibold uppercase tracking-wider">Order ID: </span>
                    <span className="font-mono font-bold text-indigo-500 dark:text-purple-400 break-all">
                      {singleOrder.id || `INTERNAL_RC_0${orderIndex + 1}`}
                    </span>
                  </div>
                  <div className="sm:text-right">
                    <span className="font-semibold">Placed On: </span>
                    <span className="font-medium">{singleOrder.date || "N/A"}</span>
                  </div>
                </div>

                {/* Items Container inside this Order */}
                <div className="space-y-4 w-full">
                  {(singleOrder.cartItems || []).map((item, itemIndex) => {
                    return (
                      <div 
                        key={item.id || itemIndex}
                        className="justify-between rounded-2xl p-6 shadow-md sm:flex sm:justify-start border transition-all"
                        style={{ 
                          backgroundColor: isDark ? '#282c34' : '#ffffff', 
                          color: isDark ? 'white' : '#111827',
                          borderColor: isDark ? '#374151' : '#e5e7eb'
                        }}
                      >
                        <img 
                          src={item.imageUrl || "https://dummyimage.com/160x160"} 
                          alt={item.title || "product-image"} 
                          className="w-full rounded-xl sm:w-40 h-40 object-cover bg-gray-50 dark:bg-zinc-800" 
                        />
                        <div className="sm:ml-6 sm:flex sm:w-full sm:justify-between mt-4 sm:mt-0">
                          <div className="flex flex-col justify-between h-full space-y-2 w-full">
                            <div>
                              <h2 className="text-xl font-bold tracking-tight">{item.title}</h2>
                              
                              {/* 🟢 DYNAMIC DETAILED PRODUCT DESCRIPTION */}
                              <p className="mt-2 text-sm opacity-70 leading-relaxed max-w-2xl">
                                {item.description || "No specific dynamic item description details provided for this catalog product item reference point."}
                              </p>
                            </div>
                            
                            <div className="flex justify-between items-end mt-4 pt-2 border-t border-gray-100 dark:border-zinc-800/50">
                              <span className="text-xs opacity-50 font-medium">Price Paid</span>
                              <p className="text-xl font-black text-violet-600 dark:text-purple-400">₹{item.price}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
          <h2 className={`text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
            No Orders Found
          </h2>
          <p className="text-sm mt-1 opacity-60">You haven't placed any checkout transactions yet.</p>
        </div>
      )}
    </Layout>
  );
}

export default Order;