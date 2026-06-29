import { useContext, useState } from 'react';
import MyContext from '../context/MyContext';
import Layout from '../components/layout/Layout';
import { MdDeleteOutline } from 'react-icons/md';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { deleteFromCart, clearCart } from '../redux/CartSlice'; // 🟢 Imported clearCart here
import { addDoc, collection } from 'firebase/firestore';
import { fireDB } from '../firebase/FirebaseConfig';
import Model from '../Components/model/model'; 

function Cart() {
  const context = useContext(MyContext);
  const { mode } = context;
  const isDark = mode === 'dark';
  const dispatch = useDispatch();

  const user = JSON.parse(localStorage.getItem('user'));
  const userUid = user?.user?.uid || user?.uid;
  const userEmail = user?.user?.email || user?.email;

  const allCartItems = useSelector((state) => state.cart);
  const cartItems = allCartItems.filter(item => item.userid === userUid);

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    pincode: '',
    mobileNumber: ''
  });

  const setName = (val) => setFormData(prev => ({ ...prev, name: val }));
  const setAddress = (val) => setFormData(prev => ({ ...prev, address: val }));
  const setPincode = (val) => setFormData(prev => ({ ...prev, pincode: val }));
  const setPhoneNumber = (val) => setFormData(prev => ({ ...prev, mobileNumber: val }));

  const subtotal = cartItems.reduce((total, item) => total + Number(item.price || 0), 0);
  const shippingCharge = cartItems.length > 0 ? 30 : 0; 
  const totalAmount = subtotal + shippingCharge;

  const buyNow = async () => {
    const { name, address, pincode, mobileNumber } = formData;

    if (!name || !address || !pincode || !mobileNumber) {
      return toast.error("All delivery fields are required to proceed", {
        position: "top-center",
        autoClose: 2000,
        theme: "colored",
      });
    }

    const addressInfo = {
      name,
      address,
      pincode,
      phoneNumber: mobileNumber,
      date: new Date().toLocaleString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
    };

    const options = {
      key: "rzp_test_T5PY6jRtK4vzJy", 
      key_secret: "G7Y6VUfjlfM9hp18YCQTeikr",
      amount: parseInt(totalAmount * 100), 
      currency: "INR",
      order_receipt: 'order_rcptid_' + name.replace(/\s+/g, '_'),
      name: "shophub",
      description: "Secure Portal Shopping Order Transaction",
      handler: async function (response) {
        toast.success('Payment Captured Successfully! 🎉');
        const paymentId = response.razorpay_payment_id;

        const orderInfo = {
          cartItems,
          addressInfo,
          date: new Date().toLocaleString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          }),
          email: userEmail || "guest@ebharat.com",
          userid: userUid || "anonymous",
          paymentId
        };

        try {
          await addDoc(collection(fireDB, "orders"), orderInfo);
          setFormData({ name: '', address: '', pincode: '', mobileNumber: '' });
          
          // 🟢 CLEAR GLOBAL REDUX CART AFTER SUCCESSFUL ORDER SAVE
          dispatch(clearCart()); 
          
        } catch (error) {
          console.error("Firestore database submission error:", error);
          toast.error("Failed to save order to the database.");
        }
      },
      theme: {
        color: "#3399cc"
      }
    };

    const pay = new window.Razorpay(options);
    pay.open();
  };

  const removeItem = (item) => {
    dispatch(deleteFromCart(item)); 
    toast.error("Item removed from cart 🗑️");
  };

  return (
    <Layout>
      <div className={`min-h-screen pt-10 pb-20 transition-colors duration-300 ${
        isDark ? 'bg-zinc-950 text-white' : 'bg-gray-50 text-gray-900'
      }`}>
        <h1 className="mb-10 text-center text-3xl font-black tracking-tight">Your Shopping Cart</h1>
        
        <div className="mx-auto max-w-5xl justify-center px-6 md:flex md:space-x-6 xl:px-0">
          
          {/* LEFT SIDE: DYNAMIC ITEMS */}
          <div className="rounded-lg md:w-2/3 space-y-4">
            {cartItems.length === 0 && (
              <div className={`text-center py-16 border rounded-2xl ${
                isDark ? 'bg-zinc-900/40 border-zinc-800' : 'bg-white border-gray-200'
              }`}>
                <p className="text-sm font-medium opacity-50">Your cart is completely empty.</p>
              </div>
            )}

            {cartItems.map((item, index) => {
              const { id, title, price, imageUrl, category, description } = item;
              
              return (
                <div 
                  key={id || index}
                  className={`flex flex-col sm:flex-row justify-between rounded-2xl border drop-shadow-sm p-5 items-center transition-all ${
                    isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'
                  }`}
                >
                  <img 
                    src={imageUrl || "https://dummyimage.com/160x160"} 
                    alt={title} 
                    className="w-full rounded-xl sm:w-32 h-32 object-cover bg-gray-100 dark:bg-zinc-800" 
                  />
                  
                  <div className="mt-4 sm:mt-0 sm:ml-6 flex-grow w-full">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider font-extrabold text-blue-600 dark:text-purple-400">
                          {category || "Catalog Item"}
                        </span>
                        <h2 className="text-lg font-bold tracking-tight line-clamp-1">{title}</h2>
                        <p className="text-xs opacity-60 line-clamp-2 mt-0.5 leading-relaxed">
                          {description || "No item description details provided."}
                        </p>
                      </div>
                      
                      <button 
                        onClick={() => removeItem(item)}
                        type="button"
                        className="text-gray-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-500/10 active:scale-95 transition-all ml-4"
                        aria-label="Remove Item"
                      >
                        <MdDeleteOutline size={22} />
                      </button>
                    </div>

                    <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100 dark:border-zinc-800/60">
                      <p className="text-xs font-semibold opacity-40">Price per unit</p>
                      <p className="text-base font-black text-blue-600 dark:text-purple-400">₹{price}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT SIDE: BILL SUMMARY PANEL */}
          <div className={`mt-6 h-fit rounded-2xl border p-6 shadow-sm md:mt-0 md:w-1/3 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'
          }`}>
            <h3 className="text-md font-bold mb-4 tracking-tight">Order Summary</h3>
            
            <div className="mb-2 flex justify-between text-sm">
              <p className="opacity-70">Subtotal ({cartItems.length} items)</p>
              <p className="font-semibold">₹{subtotal}</p>
            </div>
            
            <div className="flex justify-between text-sm">
              <p className="opacity-70">Shipping</p>
              <p className="font-semibold">{shippingCharge === 0 ? "—" : `₹${shippingCharge}`}</p>
            </div>
            
            <hr className={`my-4 ${isDark ? 'border-zinc-800' : 'border-gray-200'}`} />
            
            <div className="flex justify-between mb-6">
              <p className="text-base font-bold">Total Amount</p>
              <p className="text-lg font-black text-indigo-600 dark:text-purple-400">₹{totalAmount}</p>
            </div>
            
            {cartItems.length > 0 ? (
              <Model 
                name={formData.name} 
                address={formData.address} 
                pincode={formData.pincode} 
                phoneNumber={formData.mobileNumber} 
                setName={setName} 
                setAddress={setAddress} 
                setPincode={setPincode} 
                setPhoneNumber={setPhoneNumber} 
                buyNow={buyNow} 
              />
            ) : (
              <button
                type="button"
                disabled
                className="w-full py-3 text-center rounded-xl font-bold bg-gray-300 dark:bg-zinc-800 cursor-not-allowed text-gray-500 text-sm"
              >
                Cart Empty
              </button>
            )}
          </div>

        </div>
      </div>
    </Layout>
  );
}

export default Cart;