import React from 'react';
import { useAppSelector } from "@/store"; 
import { useNavigate } from 'react-router-dom'; 
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Avatar,
  Button,
} from "@material-tailwind/react";
import { PiSignOutLight } from "react-icons/pi";
import useAuth from '@/utils/hooks/useAuth';
import { Badge } from '@material-tailwind/react';
import { IoHomeSharp } from "react-icons/io5";
import { FaCartPlus } from "react-icons/fa";
import { toast } from 'react-toastify';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const {signOut} = useAuth();
  const {avatar, userName, email} = useAppSelector((state) => state.auth);
  const {cartItems} = useAppSelector((state) => state.product);

  const handleSignOut = async() => {
    await signOut();
    toast.success('You have signed out successfully. Welcome back anytime!'); 
  };
  
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-10">
      <div className="flex flex-col md:flex-row justify-between items-center p-3 mx-4 md:mx-32">
        <div className="flex items-center justify-between w-full">
          <IoHomeSharp 
            onClick={() => navigate('/')} 
            className="text-3xl cursor-pointer text-blue-800" 
          />
          
        </div>
      </div>
    </header>
  );
};

export default Header;
