import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContex';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../../firebase.init';
import { toast } from 'react-toastify';

const AuthProvider = ({children}) => {

    const [user , setUser]=useState(null)


const handleRegister= (email , password)=>{

return createUserWithEmailAndPassword(auth , email , password)

}

const handleLogin = ( email ,password)=>{
    return signInWithEmailAndPassword(auth ,email ,password)
}

const handleLogout=()=>{
      signOut(auth).then(( )=>toast.success('user log out'))
      .catch(() =>  toast.error('user not logout'))
}



useEffect(()=>{
const unsubscribe = onAuthStateChanged(auth , currentUser =>{
    setUser(currentUser)
}) 
return ()=>unsubscribe()
},[])




const userInfo = {
handleRegister,
handleLogin,
user,
handleLogout
}

    return (
         <AuthContext.Provider value={userInfo}>
            {children}
         </AuthContext.Provider>
    );
};

export default AuthProvider;