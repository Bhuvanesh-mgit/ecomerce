import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import MyState from './context/MyState.jsx'
import { ToastContainer ,Bounce} from 'react-toastify'
import { Provider } from 'react-redux'
import { store } from './redux/Store.jsx'



createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    <MyState>
    <Provider store={store}>
      <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="dark"
transition={Bounce}
/>
    <App />
    </Provider>
    </MyState>
  </StrictMode>,
)
