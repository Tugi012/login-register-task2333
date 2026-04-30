import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

function Check({children}) {
const {isAuth} = useSelector((state)=>state.auth)
if (isAuth) {
   return <Navigate to={'/'}/>
}
return children;
}

export default Check