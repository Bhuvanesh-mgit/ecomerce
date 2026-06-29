import React, { useContext, useEffect, useState } from 'react';
import Layout from '../../components/layout/Layout';
import MyContext from '../../context/MyContext';
import { useParams } from 'react-router-dom'; // 🟢 Added to capture the product ID from the route URL
import { useDispatch } from 'react-redux'; // 🟢 Added to dispatch actions to Redux
import { addToCart } from '../../redux/cartSlice'; // Adjust this path to your exact cartSlice location
import { toast } from 'react-toastify';

const ProductInfo = () => {
    const context = useContext(MyContext);
    const { mode, product } = context;
    const isDark = mode === 'dark';

    // 1. 🟢 EXTRACT UNIQUE ID FROM URL ROUTE
    const { id } = useParams();

    // Local state to hold the specific matched product object data
    const [singleProduct, setSingleProduct] = useState(null);
    const dispatch = useDispatch();

    // 2. 🟢 SCANS DYNAMIC CONTEXT ARRAY FOR THE MATCHING ID
    useEffect(() => {
        if (product && product.length > 0) {
            const findProduct = product.find((item) => item.id === id);
            if (findProduct) {
                setSingleProduct(findProduct);
            }
        }
    }, [id, product]);

    // 3. 🟢 SERIALIZABLE REDUX DISPATCH WORKFLOW
    const handleAddToCart = () => {
        if (!singleProduct) return;

        // Clone the item data, changing non-serializable fields (like Firestore Timestamps) into a primitive type
        const serializableItem = {
            ...singleProduct,
            time: singleProduct.time?.seconds ? singleProduct.time.seconds * 1000 : String(singleProduct.time)
        };

        dispatch(addToCart(serializableItem));
        toast.success("Added to Cart Successfully! 🛒");
    };

    // Fallback loading indicator while array scans execute
    if (!singleProduct) {
        return (
            <Layout>
                <div className={`min-h-screen flex items-center justify-center transition-colors ${
                    isDark ? 'bg-zinc-950 text-white' : 'bg-gray-50 text-gray-900'
                }`}>
                    <p className="text-sm font-semibold animate-pulse opacity-50">Loading product information...</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <section className={`body-font overflow-hidden min-h-screen pt-12 pb-24 transition-colors duration-300 ${
                isDark ? 'bg-zinc-950 text-white' : 'bg-gray-50 text-gray-900'
            }`}>
                <div className="container px-5 py-20 mx-auto">
                    <div 
                        className={`lg:w-4/5 mx-auto flex flex-wrap rounded-2xl border p-6 md:p-10 shadow-sm transition-all ${
                            isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-gray-200 text-gray-900'
                        }`}
                    >
                        {/* Dynamic Product Image Canvas Asset */}
                        <img
                            alt={singleProduct.title || "Product asset layout representation"}
                            className="lg:w-1/2 w-full lg:h-auto max-h-[400px] object-cover object-center rounded-xl border dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 p-2 shadow-sm"
                            src={singleProduct.imageUrl || "https://dummyimage.com/400x400"}
                            onError={(e) => { e.target.src = "https://dummyimage.com/400x400"; }}
                        />

                        {/* Product Detail Descriptive Information Panel */}
                        <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0 flex flex-col justify-center">
                            
                            {/* Dynamic Category Tag Display */}
                            <h2 className="text-xs font-bold tracking-widest text-indigo-500 dark:text-purple-400 uppercase mb-1">
                                {singleProduct.category || "ShopHub"}
                            </h2>
                            
                            {/* Dynamic Title Parameter */}
                            <h1 className={`text-3xl title-font font-black tracking-tight mb-3 ${
                                isDark ? 'text-white' : 'text-gray-900'
                            }`}>
                                {singleProduct.title}
                            </h1>

                            {/* Standard Review Interface Frame */}
                            <div className="flex mb-4 items-center">
                                <span className="flex items-center gap-0.5 text-amber-500">
                                    {[...Array(4)].map((_, i) => (
                                        <svg key={i} fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} className="w-4 h-4" viewBox="0 0 24 24">
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                        </svg>
                                    ))}
                                    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} className="w-4 h-4" viewBox="0 0 24 24">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                    <span className="text-gray-500 dark:text-zinc-400 text-xs font-semibold ml-3">4 Reviews</span>
                                </span>
                            </div>

                            {/* Dynamic Description Box */}
                            <p className={`leading-relaxed border-b-2 mb-6 pb-6 text-sm font-medium opacity-80 ${
                                isDark ? 'border-zinc-800 text-zinc-300' : 'border-gray-100 text-gray-600'
                            }`}>
                                {singleProduct.description || "No specific summary design particulars detailed for this stock repository tracking index entry."}
                            </p>
                         
                            {/* Transaction Footer Action Row */}
                            <div className="flex items-center">
                                <span className={`title-font font-black text-2xl tracking-tight ${
                                    isDark ? 'text-white' : 'text-gray-900'
                                }`}>
                                    ₹ {singleProduct.price}
                                </span>
                                
                                {/* 🟢 FUNCTIONAL ADD TO CART REDUX DISPATCH BUTTON */}
                                <button 
                                    onClick={handleAddToCart}
                                    type="button"
                                    className="flex ml-auto text-white bg-blue-700 hover:bg-blue-600 border-0 py-2.5 px-8 font-bold focus:outline-none rounded-xl shadow-md transition-colors transform active:scale-[0.99]"
                                >
                                    Add To Cart
                                </button>
                                
                                <button className="rounded-xl w-10 h-10 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-250 dark:hover:bg-zinc-700 transition-colors p-0 border-0 inline-flex items-center justify-center text-gray-500 dark:text-zinc-400 ml-4">
                                    <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} className="w-5 h-5" viewBox="0 0 24 24">
                                        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default ProductInfo;