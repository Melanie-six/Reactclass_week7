import { useState, useEffect } from 'react';
import * as bootstrap from "bootstrap";
import axios from "axios";
import ProductPage from '../../components/ProductPage';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;


function AdminProduct() {
  
  const [isAuth, setIsAuth] = useState(false);

  const checkLogin = async () => {
        try {
        const token = document.cookie.split("; ")
            .find((row) => row.startsWith("hexToken="))
            ?.split("=")[1];
        if (!token) {
            return;
        }
        axios.defaults.headers.common['Authorization'] = token;
        await axios.post(`${API_BASE}/api/user/check`);
        setIsAuth(true);
        } catch(error) {
            setIsAuth(false);
            console.log(error.response);
        }
    };

    useEffect(() => {
        checkLogin();
    },[]);

  return (
    <>
    <ProductPage setIsAuth={setIsAuth} />
    </>
  )
}

export default AdminProduct
