import './App.css';
import Login from './component/Login';
import Dashboard from './component/dashboard/Dashboard';
import Orders from './component/orders/Orders';
import Sell from './component/sell/Sell';
import Stock from './component/stock/Stock';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RegisterUser from './component/RegisterUser';
import ForgotPassword from './component/ForgotPassword';
import { useEffect, useReducer, useState } from 'react';
import { userReducer } from './reducers/userReducer';
import { stockReducer } from './reducers/stockReducer';

const USER_STORAGE_KEY = 'salesManagementUser';

const getInitialUserState = () => {
  const storedUser = localStorage.getItem(USER_STORAGE_KEY);

  if (!storedUser) {
    return { user: null };
  }

  try {
    return { user: JSON.parse(storedUser) };
  } catch {
    localStorage.removeItem(USER_STORAGE_KEY);
    return { user: null };
  }
};

function App() {
  const stockInitialState = {editingStock: null, stock: []};

  const [userState, userDispatch] = useReducer(userReducer, undefined, getInitialUserState);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [stockState, stockDispatch] = useReducer(stockReducer, stockInitialState);


  useEffect(() => {
    if (!userState.user) {
      localStorage.removeItem(USER_STORAGE_KEY);
      return;
    }

    const userToPersist = Object.fromEntries(
      Object.entries(userState.user).filter(([key]) => !/password/i.test(key))
    );
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userToPersist));
  }, [userState.user]);

  const layoutProps = {
    sidebarCollapsed,
    onToggleSidebar: () => setSidebarCollapsed((collapsed) => !collapsed),
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={userState.user ? <Navigate to="/dashboard" replace /> : <Login user={userState.user} dispatch={userDispatch}/>} />
          <Route path="/login" element={userState.user ? <Navigate to="/dashboard" replace /> : <Login user={userState.user} dispatch={userDispatch}/>} />
          
          <Route path="/dashboard" element={userState.user ? <Dashboard user={userState.user} dispatch={userDispatch} {...layoutProps} /> : <Navigate to="/login" replace />} />
          <Route path="/orders" element={userState.user ? <Orders user={userState.user} dispatch={userDispatch} {...layoutProps} /> : <Navigate to="/login" replace />} />
          <Route path="/sells" element={userState.user ? <Sell user={userState.user} dispatch={userDispatch} {...layoutProps} /> : <Navigate to="/login" replace />} />
          <Route path="/stock" element={userState.user ? <Stock user={userState.user} dispatch={userDispatch} {...layoutProps} stock={stockState.stock}/> : <Navigate to="/login" replace />} />

          <Route path="/register" element={<RegisterUser user={userState.user} dispatch={userDispatch}/>} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
