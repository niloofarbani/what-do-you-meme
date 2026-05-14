import React from 'react';
import { useSelector } from 'react-redux';
import Login from '../components/Auth/Login';

const LoginPage = () => {
  const user = useSelector((state) => state.auth.user);

  if (user) {
    return <div>Welcome {user.username}</div>;
  }

  return (
    <div>
      <h2>Login</h2>
      <Login />
    </div>
  );
};

export default LoginPage;
