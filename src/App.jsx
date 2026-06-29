import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Order from "./pages/Order";
import Cart from "./pages/Cart";
import NoPage from "./pages/NoPage";
import Dashboard from "./pages/Admin/Dashboard";
import MyState from "./context/MyState";
import AllProducts from "./pages/AllProducts";
import Login from "./pages/registration/Login";
import Signup from "./pages/registration/Register";
import ProductInfo from "./pages/Productinfo/ProductInfo";
import AddProduct from "./pages/Admin/AddProduct";
import UpdateProduct from "./pages/Admin/UpdateProduct";
import { Navigate } from "react-router-dom";

const App = () => {
  return (
    <MyState>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/order" element={
          <ProtectedRoutes>
            <Order/>
          </ProtectedRoutes>
           } />

          <Route path="/cart" element={<Cart />} />
          <Route path="/dashboard" element={
            <ProtectedRoutesForAdmin>
           <Dashboard/>
           </ProtectedRoutesForAdmin> 
          } />

          <Route path="/products" element={<AllProducts />} />
          <Route path="/add-product" element={
            <ProtectedRoutesForAdmin>
           <AddProduct/>
           </ProtectedRoutesForAdmin>
          } />

          <Route path="/update-product" element={
            <ProtectedRoutesForAdmin>
           <UpdateProduct/>
           </ProtectedRoutesForAdmin>
          } />

          <Route path="/product_info/:id" element={<ProductInfo />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/*" element={<NoPage />} />
        </Routes>
      </Router>
    </MyState>
  );
};

export default App;

//protected routes user

export const ProtectedRoutes = ({ children }) => {
  if (localStorage.getItem('user')) {
    return children
  }
  else {
    return <Navigate to='/login' />
  }
}
 //protected for admin

export const ProtectedRoutesForAdmin = ({children}) => {
  const admin = JSON.parse(localStorage.getItem('user'))
  console.log("Current Admin Object:", admin);
  console.log("Extracted Email:", admin?.email || admin?.user?.email);
// 1. List of authorized admin emails
  const adminEmails = ['bhuvanesh.m444@gmail.com', 'navaneethkichu46@gmail.com'];

  // 2. Extract email safely checking both common data shapes
  const adminEmail = admin?.email || admin?.user?.email;

  // 3. Verify the user exists AND their email is in your admin list
  if (admin && adminEmails.includes(adminEmail)) {
    return children;
  } else {
    return <Navigate to='/login' />;
  }
};
