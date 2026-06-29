import React, { useContext, useState } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import MyContext from '../../context/MyContext';
import { MdOutlineProductionQuantityLimits } from 'react-icons/md';
import { FaUser, FaCartPlus } from 'react-icons/fa';
import { AiFillShopping } from 'react-icons/ai';
import { Link } from 'react-router-dom';

function DashboardTab() {
  const context = useContext(MyContext);
  const { mode, products, product, deleteProduct, setProducts, order, users } = context; 
  const isDark = mode === 'dark';

  const add = () => {
    window.location.href = '/add-product';
  };

  // 🟢 DYNAMIC USER RESOLVER: 
  // If your context doesn't fetch a global 'users' collection yet,
  // this extracts unique customer profiles out of your existing orders array automatically.
  const dynamicUsers = order && order.length > 0 
    ? Array.from(new Map(order.map(o => [o.userid, o])).values()).map(o => ({
        uid: o.userid,
        name: o.addressInfo?.name || "Anonymous Buyer",
        address: o.addressInfo?.address || "N/A",
        pincode: o.addressInfo?.pincode || "N/A",
        phoneNumber: o.addressInfo?.phoneNumber || "N/A",
        email: o.email || "N/A",
        date: o.date || "Recent"
      }))
    : [];

  // Prioritize global registered users array if you add it to context later, otherwise fallback to derived users
  const userList = users && users.length > 0 ? users : dynamicUsers;

  return (
    <div className={`w-full py-8 px-4 transition-colors duration-300 ${isDark ? 'bg-zinc-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto">
        
        <Tabs defaultIndex={0} selectedTabClassName="tab-selected">
          
          {/* Navigation Tab Heads */}
          <TabList className={`grid grid-cols-3 gap-3 max-w-2xl mx-auto p-1.5 mb-12 rounded-2xl border transition-all ${
            isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-gray-200/50 border-gray-200'
          }`}>
            <Tab className="outline-none cursor-pointer group">
              <div className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm tracking-tight transition-all duration-200 ${
                isDark 
                  ? 'text-zinc-400 hover:text-white bg-transparent [.tab-selected_&]:bg-purple-600 [.tab-selected_&]:text-white [.tab-selected_&]:shadow-lg [.tab-selected_&]:shadow-purple-600/20' 
                  : 'text-gray-600 hover:text-gray-900 bg-transparent [.tab-selected_&]:bg-purple-600 [.tab-selected_&]:text-white [.tab-selected_&]:shadow-md'
              }`}>
                <MdOutlineProductionQuantityLimits size={18} />
                <span className="hidden sm:inline">Products</span>
              </div>
            </Tab>

            <Tab className="outline-none cursor-pointer group">
              <div className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm tracking-tight transition-all duration-200 ${
                isDark 
                  ? 'text-zinc-400 hover:text-white bg-transparent [.tab-selected_&]:bg-amber-500 [.tab-selected_&]:text-white [.tab-selected_&]:shadow-lg [.tab-selected_&]:shadow-amber-500/20' 
                  : 'text-gray-600 hover:text-gray-900 bg-transparent [.tab-selected_&]:bg-amber-500 [.tab-selected_&]:text-white [.tab-selected_&]:shadow-md'
              }`}>
                <AiFillShopping size={18} />
                <span className="hidden sm:inline">Orders</span>
              </div>
            </Tab>

            <Tab className="outline-none cursor-pointer group">
              <div className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm tracking-tight transition-all duration-200 ${
                isDark 
                  ? 'text-zinc-400 hover:text-white bg-transparent [.tab-selected_&]:bg-emerald-500 [.tab-selected_&]:text-white [.tab-selected_&]:shadow-lg [.tab-selected_&]:shadow-emerald-500/20' 
                  : 'text-gray-600 hover:text-gray-900 bg-transparent [.tab-selected_&]:bg-emerald-500 [.tab-selected_&]:text-white [.tab-selected_&]:shadow-md'
              }`}>
                <FaUser size={14} />
                <span className="hidden sm:inline">Users</span>
              </div>
            </Tab>
          </TabList>

          {/* ========================================================================= */}
          {/* TAB PANEL CONTAINER 1: PRODUCT MANAGEMENT DETAILS */}
          {/* ========================================================================= */}
          <TabPanel className="animate-in fade-in-50 duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-black tracking-tight">Product Details Matrix</h2>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>Add, remove, or modify elements in your catalog dataset inventory stream</p>
              </div>
              <button
                type="button"
                onClick={add}
                className="flex items-center justify-center gap-2 bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold py-2.5 px-5 rounded-xl text-sm shadow-md shadow-indigo-600/10 active:scale-95 transition-all self-start sm:self-center"
              >
                Add Product <FaCartPlus size={16} />
              </button>
            </div>

            <div className={`w-full overflow-x-auto rounded-2xl border shadow-xl ${isDark ? 'border-zinc-800/80 bg-zinc-900/20' : 'border-gray-200 bg-white'}`}>
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className={`border-b text-xs font-bold uppercase tracking-wider ${isDark ? 'bg-zinc-900/60 border-zinc-800 text-zinc-400' : 'bg-gray-100 border-gray-200 text-gray-500'}`}>
                    <th className="px-6 py-4">S.No</th>
                    <th className="px-6 py-4">Image</th>
                    <th className="px-6 py-4">Title</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-zinc-800/60">
                  {product?.map((item, index) => {
                    const { id, title, price, imageUrl, category, date } = item;
                    return (
                      <tr key={id || index} className={`transition-colors ${isDark ? 'hover:bg-zinc-900/40 text-zinc-300' : 'hover:bg-gray-50 text-gray-700'}`}>
                        <td className="px-6 py-4 font-semibold">{index + 1}</td>
                        <td className="px-6 py-4">
                          <img className="w-12 h-12 object-cover rounded-xl border dark:border-zinc-700 shadow-sm" src={imageUrl || "https://dummyimage.com/100x100"} alt={title} />
                        </td>
                        <td className={`px-6 py-4 font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</td>
                        <td className="px-6 py-4 font-semibold">₹{price}</td>
                        <td className="px-6 py-4">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${isDark ? 'bg-zinc-800 text-zinc-300' : 'bg-gray-100 text-gray-600'}`}>
                            {category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-xs opacity-80">{date || "Recent"}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <button 
                              onClick={() => { if (window.confirm("Are you sure you want to delete this product?")) deleteProduct(item); }}
                              className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                              </svg>
                            </button>
                            <Link to="/update-product" onClick={() => setProducts(item)}>
                              <button className="p-1.5 rounded-lg text-blue-500 hover:bg-blue-500/10 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                                </svg>
                              </button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </TabPanel>

          {/* ========================================================================= */}
          {/* TAB PANEL CONTAINER 2: CUSTOMER ORDER INVOICE TRACKING */}
          {/* ========================================================================= */}
          <TabPanel className="animate-in fade-in-50 duration-200">
            <div className="mb-6">
              <h2 className="text-2xl font-black tracking-tight">Incoming Order Manifest</h2>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>Review customer address data points, payment IDs, and route fulfillment</p>
            </div>

            <div className={`w-full overflow-x-auto rounded-2xl border shadow-xl ${isDark ? 'border-zinc-800/80 bg-zinc-900/20' : 'border-gray-200 bg-white'}`}>
              <table className="w-full text-sm text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className={`border-b text-xs font-bold uppercase tracking-wider ${isDark ? 'bg-zinc-900/60 border-zinc-800 text-zinc-400' : 'bg-gray-100 border-gray-200 text-gray-500'}`}>
                    <th className="px-6 py-4">Payment Id</th>
                    <th className="px-6 py-4">Product Image</th>
                    <th className="px-6 py-4">Title</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Customer Name</th>
                    <th className="px-6 py-4">Shipping Address</th>
                    <th className="px-6 py-4">Pincode</th>
                    <th className="px-6 py-4">Phone Number</th>
                    <th className="px-6 py-4">Email Reference</th>
                    <th className="px-6 py-4">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-zinc-800/60">
                  {order && order.length > 0 ? (
                    order.map((singleOrder) => {
                      const { paymentId, addressInfo, email, date, cartItems } = singleOrder;
                      return (cartItems || []).map((item, index) => (
                        <tr key={`${paymentId}-${item.id || index}`} className={`${isDark ? 'text-zinc-300 hover:bg-zinc-900/40' : 'text-gray-700 hover:bg-gray-50'}`}>
                          <td className="px-6 py-4 text-xs font-mono font-bold text-indigo-500 dark:text-indigo-400">{paymentId || "N/A"}</td>
                          <td className="px-6 py-4">
                            <img className="w-10 h-10 object-cover rounded-xl bg-gray-100 dark:bg-zinc-800" src={item.imageUrl || "https://dummyimage.com/100x100"} alt="product" />
                          </td>
                          <td className={`px-6 py-4 font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.title || "Untitled Product"}</td>
                          <td className="px-6 py-4 font-semibold">₹{item.price || "0"}</td>
                          <td className="px-6 py-4">{item.category || "General"}</td>
                          <td className="px-6 py-4 font-medium">{addressInfo?.name || "N/A"}</td>
                          <td className="px-6 py-4 truncate max-w-xs" title={addressInfo?.address}>{addressInfo?.address || "N/A"}</td>
                          <td className="px-6 py-4 font-mono text-xs">{addressInfo?.pincode || "N/A"}</td>
                          <td className="px-6 py-4 text-xs">{addressInfo?.phoneNumber || "N/A"}</td>
                          <td className="px-6 py-4 text-xs">{email || "N/A"}</td>
                          <td className="px-6 py-4 text-xs opacity-80">{date || "N/A"}</td>
                        </tr>
                      ));
                    })
                  ) : (
                    <tr>
                      <td colSpan="11" className="text-center py-10 opacity-50 text-sm font-medium">No customer transactions recorded yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </TabPanel>

          {/* ========================================================================= */}
          {/* TAB PANEL CONTAINER 3: DYNAMIC REGISTERED USERS LEDGER */}
          {/* ========================================================================= */}
          <TabPanel className="animate-in fade-in-50 duration-200">
            <div className="mb-6">
              <h2 className="text-2xl font-black tracking-tight">User Account Ledger</h2>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>Active verified buyer database matrices, profiles, and registration timelines</p>
            </div>

            <div className={`w-full overflow-x-auto rounded-2xl border shadow-xl ${isDark ? 'border-zinc-800/80 bg-zinc-900/20' : 'border-gray-200 bg-white'}`}>
              <table className="w-full text-sm text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className={`border-b text-xs font-bold uppercase tracking-wider ${isDark ? 'bg-zinc-900/60 border-zinc-800 text-zinc-400' : 'bg-gray-100 border-gray-200 text-gray-500'}`}>
                    <th className="px-6 py-4">S.No</th>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Default Address</th>
                    <th className="px-6 py-4">Pincode</th>
                    <th className="px-6 py-4">Phone Number</th>
                    <th className="px-6 py-4">Email Address</th>
                    <th className="px-6 py-4">Latest Transaction</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-zinc-800/60">
                  {userList && userList.length > 0 ? (
                    userList.map((userData, index) => (
                      <tr key={userData.uid || index} className={`${isDark ? 'text-zinc-300 hover:bg-zinc-900/40' : 'text-gray-700 hover:bg-gray-50'}`}>
                        <td className="px-6 py-4 font-semibold">{index + 1}.</td>
                        <td className={`px-6 py-4 font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{userData.name}</td>
                        <td className="px-6 py-4 truncate max-w-xs" title={userData.address}>{userData.address}</td>
                        <td className="px-6 py-4 font-mono text-xs">{userData.pincode}</td>
                        <td className="px-6 py-4 text-xs">{userData.phoneNumber}</td>
                        <td className="px-6 py-4 text-xs font-medium text-indigo-500 dark:text-indigo-400">{userData.email}</td>
                        <td className="px-6 py-4 text-xs opacity-80">{userData.date}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center py-10 opacity-50 text-sm font-medium">No registered customer accounts found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </TabPanel>

        </Tabs>
      </div>
    </div>
  );
}

export default DashboardTab;