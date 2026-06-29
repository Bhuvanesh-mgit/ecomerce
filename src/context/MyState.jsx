import MyContext from '../context/MyContext';
import { fireDB } from '../firebase/FirebaseConfig';
import { Timestamp, addDoc, collection, deleteDoc, doc, getDocs, onSnapshot, orderBy, query, setDoc } from 'firebase/firestore';
import { toast } from 'react-toastify';
import { useState, useEffect } from "react";


function MyState(props) {
  const [mode, setMode] = useState('light');
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState([]);
  const [order, setOrder] = useState([]);


  // Initial shape for clearing inputs safely
  const initialProductState = {
    title: "",
    price: "",
    imageUrl: "",
    category: "",
    description: "",
    time: Timestamp.now(),
    date: new Date().toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
  };

  const [products, setProducts] = useState(initialProductState);

  // ********************** Theme Toggle Mode **********************
  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = 'rgb(17, 24, 39)';
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
    }
  };

  // ********************** Add Product Section **********************
  const addProduct = async () => {
    if (!products.title || !products.price || !products.imageUrl || !products.category || !products.description) {
      return toast.error('Please fill all fields');
    }
    
    const productRef = collection(fireDB, "products");
    setLoading(true);
    
    try {
      await addDoc(productRef, {
        ...products,
        time: Timestamp.now() // Always stamp exact upload time
      });
      toast.success("Product added successfully 🎉");

      setProducts(initialProductState);
       window.location.href=("/dashboard")
        setTimeout(() => {
  console.log("This runs after 3 seconds! ⏰");
}, 3000);
      
      // Clean object reset instead of empty string ""
      // If you track a modal state globally, toggle it here instead of closeModal()
    } catch (error) {
      console.error("Firestore add error: ", error);
      toast.error("Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  // ********************** Get Product Section **********************
  const getProductData = () => {
    setLoading(true);
    try {
      const q = query(collection(fireDB, "products"), orderBy("time"));
      
      // onSnapshot returns an unsubscribe function natively handle listeners automatically
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        let productsArray = [];
        querySnapshot.forEach((doc) => {
          productsArray.push({ ...doc.data(), id: doc.id });
        });
        setProduct(productsArray);
        setLoading(false);
      }, (error) => {
        console.error("Snapshot error: ", error);
        setLoading(false);
      });

      return unsubscribe;
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  // ********************** Update Product Section **********************
  const editHandle = (item) => {
    setProducts(item);
  };

  const updateProduct = async () => {
    setLoading(true);
    try {
      await setDoc(doc(fireDB, "products", products.id), products);
      toast.success("Product updated successfully ✨");
      setProducts(initialProductState);
      window.location.href = '/dashboard';
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // ********************** Delete Product Section **********************
  const deleteProduct = async (item) => {
    setLoading(true);
    try {
      await deleteDoc(doc(fireDB, "products", item.id));
      toast.success('Product deleted successfully 🗑️');
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete product');
    } finally {
      setLoading(false);
    }
  };

  // ********************** Get Order Section **********************
  const getOrderData = async () => {
    setLoading(true);
    try {
      // 🟢 FIXED: Changed fireDb to fireDB
      const result = await getDocs(collection(fireDB, "orders")); 
      const ordersArray = [];
      result.forEach((doc) => {
        ordersArray.push({ ...doc.data(), id: doc.id });
      });
      setOrder(ordersArray);
    } catch (error) {
      console.error("Order fetch error: ", error);
    } finally {
      setLoading(false);
    }
  };

  // ********************** Component Initial Loading **********************
  useEffect(() => {
    const unsubscribeProducts = getProductData();
    getOrderData();

    // Clean up our active real-time firestore listener on dismount
    return () => {
      if (unsubscribeProducts) unsubscribeProducts();
    };
  }, []);

const [searchkey, setSearchkey] = useState('');
const [filterType, setFilterType] = useState('');
const [filterPrice, setFilterPrice] = useState('');

const resetFilters = () => {
  setSearchkey('');
  setFilterType('');
  setFilterPrice('');
};

return (
  <MyContext.Provider value={{
    mode, toggleMode, loading, setLoading,
    product, order, products, addProduct,deleteProduct,updateProduct,setProducts,
    searchkey, setSearchkey, filterType, setFilterType, 
    filterPrice, setFilterPrice, resetFilters          
  }}>
    {props.children}
  </MyContext.Provider>
);
}

export default MyState;