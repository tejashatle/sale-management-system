import './App.css';
import Login from './component/Login';
import Dashboard from './component/dashboard/Dashboard';
import Orders from './component/orders/Orders';
import Sell from './component/sell/Sell';
import Stock from './component/stock/Stock';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RegisterUser from './component/RegisterUser';
import ForgotPassword from './component/ForgotPassword';
import { useReducer, useState } from 'react';
import { userReducer } from './reducers/userReducer';

function App() {

  const userInitialState = { user: null };

  const [userState, userDispatch] = useReducer(userReducer, userInitialState);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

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
          <Route path="/stock" element={userState.user ? <Stock user={userState.user} dispatch={userDispatch} {...layoutProps} /> : <Navigate to="/login" replace />} />

          <Route path="/register" element={<RegisterUser user={userState.user} dispatch={userDispatch}/>} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
