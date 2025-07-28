 import axios from 'axios';
import React from 'react';

 const AuthAxios =axios.create({
    baseURL : 'http://localhost:5000'
})
 
 const useAuthAxios = () => {
    return  AuthAxios
 };
 
 export default useAuthAxios;