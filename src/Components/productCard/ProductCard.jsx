import React, { useContext } from 'react'
import MyContext from '../../context/MyContext'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../../redux/cartSlice' 
import { toast } from 'react-toastify'

function ProductCard() {
    const context = useContext(MyContext)
    // 🟢 EXTRACTED FIXED FILTER CONFIGURATION VARIABLES FROM YOUR GLOBAL STATE
    const { mode, product, searchkey, filterType, filterPrice } = context
    const isDark = mode === 'dark'

    const dispatch = useDispatch()
    const cartItems = useSelector((state) => state.cart)

    const addCart = (item) => {
        const user = JSON.parse(localStorage.getItem('user'));
        const userUid = user?.user?.uid || user?.uid;

        if (!userUid) {
            return toast.warn("Please login to start shopping! 🔐");
        }

        const serializableItem = {
            ...item,
            userid: userUid, 
            time: item.time?.seconds ? item.time.seconds * 1000 : String(item.time)
        };

        dispatch(addToCart(serializableItem));
        toast.success("Added to Cart Successfully! 🛒");
    };

    // 🟢 APPLIED THE CONDITIONAL FILTER MATRIX (ONLY TRIGGERS UPON BUTTON SUBMISSION)
    const filteredProducts = product ? product.filter((item) => {
        // 1. Check title against global search key string reference
        const matchesSearch = searchkey === "" || item.title.toLowerCase().includes(searchkey.toLowerCase());
        
        // 2. Evaluate current category select badge option settings
        const matchesCategory = filterType === "" || item.category.toLowerCase() === filterType.toLowerCase();
        
        // 3. Scale maximum ceiling price parameter limitations
        const matchesPrice = filterPrice === "" || Number(item.price) <= Number(filterPrice);

        return matchesSearch && matchesCategory && matchesPrice;
    }) : [];
    
    return (
        <section className="text-gray-600 body-font">
            <div className="container px-8 py-8 md:py-16 mx-auto">
                
                {/* Heading Block Section */}
                <div className="lg:w-1/2 w-full mb-6 lg:mb-10">
                    <h1 className="sm:text-3xl text-2xl font-medium title-font mb-2 text-gray-900" style={{ color: isDark ? 'white' : '' }}>
                        Our Latest Collection
                    </h1>
                    <div className="h-1 w-20 bg-blue-600 rounded"></div>
                </div>

                {/* DYNAMIC PRODUCT GRID LOOP */}
                <div className="flex flex-wrap -m-4">
                    
                    {/* Empty State fallback when no products clear active filter validations */}
                    {filteredProducts.length === 0 && (
                        <div className="w-full text-center py-20 border-2 border-dashed rounded-2xl opacity-50 max-w-xl mx-auto px-4 mt-4">
                            <p className="text-lg font-bold tracking-tight" style={{ color: isDark ? 'white' : '#111827' }}>
                                No matching products discovered
                            </p>
                            <p className="text-xs mt-0.5">Try executing another search keyword or resetting options.</p>
                        </div>
                    )}

                    {/* 🟢 MAP OVER FILTERED PRODUCTS MATRIX INSTEAD OF RAW COLLECTION */}
                    {filteredProducts.map((item, index) => {
                        const { id, title, price, imageUrl, category } = item;

                        return (
                          <div key={id || index} className="p-4 md:w-1/4 drop-shadow-lg w-full">
                            <div
                              className="h-full border-2 hover:shadow-2xl border-gray-200 border-opacity-60 rounded-2xl overflow-hidden transition-all duration-300 transform hover:scale-[1.01]"
                              style={{
                                backgroundColor: isDark ? 'rgb(46 49 55)' : 'white',
                                color: isDark ? 'white' : '',
                                borderColor: isDark ? '#3f3f46' : '',
                              }}
                            >
                              {/* Image Display Asset wrapper */}
                              <div className="flex justify-center cursor-pointer aspect-video md:aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                                <img
                                  className="w-full h-full object-cover p-2 transform hover:scale-105 transition-transform duration-300 ease-in-out"
                                  src={imageUrl || 'https://dummyimage.com/720x400'}
                                  alt={title || 'product asset'}
                                  onError={(e) => {
                                    e.target.src = 'https://dummyimage.com/720x400';
                                  }}
                                />
                              </div>

                              {/* Product Meta Text Context block */}
                              <div className="p-5 border-t-2 dark:border-zinc-700">
                                <h2
                                  className="tracking-widest text-[10px] uppercase font-bold text-gray-400 mb-1"
                                  style={{ color: isDark ? '#a1a1aa' : '' }}
                                >
                                  {category || 'Catalog Item'}
                                </h2>

                                <h1
                                  className="title-font text-base font-bold text-gray-900 mb-3 line-clamp-1"
                                  style={{ color: isDark ? 'white' : '' }}
                                >
                                  {title}
                                </h1>

                                <p className="leading-relaxed text-lg font-black mb-4 text-blue-600 dark:text-blue-400">
                                  ₹ {price}
                                </p>

                                <div className="flex justify-center">
                                  <button
                                    onClick={() => addCart(item)}
                                    type="button"
                                    className="focus:outline-none text-white bg-blue-700 hover:bg-blue-600 focus:ring-4 focus:ring-blue-300/40 font-bold rounded-xl text-sm w-full py-2.5 transition-colors active:scale-[0.99] transform"
                                  >
                                    Add To Cart
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                    })}

                </div>
            </div>
        </section>
    )
}

export default ProductCard;