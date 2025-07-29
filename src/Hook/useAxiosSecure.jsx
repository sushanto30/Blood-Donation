import axios from 'axios';
import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContex';

const AxiosSecure = axios.create({
    baseURL: 'https://blood-donation-server-black.vercel.app'
})

const useAxiosSecure = () => {

    const {user} = useContext(AuthContext)

    if(!user){
        return 'load.......'
    }

    else{
        AxiosSecure.interceptors.request.use(config =>{
            config.headers.authorization = `bearer ${user?.accessToken}`
            return config
        },
        error =>{
            return Promise.reject(error)
        }
    )
    } 





    return  AxiosSecure
};

export default useAxiosSecure;