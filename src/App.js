import './App.css';
import Login from './component/Login';
import Dashboard from './component/dashboard/Dashboard';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RegisterUser from './component/RegisterUser';
import ForgotPassword from './component/ForgotPassword';
import { useReducer } from 'react';
import { userReducer } from './reducers/userReducer';

function App() {

  const userInitialState = { user: null };

  const [userState, userDispatch] = useReducer(userReducer, userInitialState);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={userState.user ? <Navigate to="/dashboard" replace /> : <Login user={userState.user} dispatch={userDispatch}/>} />
          <Route path="/login" element={userState.user ? <Navigate to="/dashboard" replace /> : <Login user={userState.user} dispatch={userDispatch}/>} />
          <Route path="/dashboard" element={userState.user ? <Dashboard user={userState.user} /> : <Navigate to="/login" replace />} />
          <Route path="/register" element={<RegisterUser user={userState.user} dispatch={userDispatch}/>} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
