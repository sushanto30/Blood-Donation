 import axios from 'axios';
import React from 'react';

 const AuthAxios =axios.create({
    baseURL : 'https://blood-donation-server-black.vercel.app'
})
 
 const useAuthAxios = () => {
    return  AuthAxios
 };
 
 export default useAuthAxios;