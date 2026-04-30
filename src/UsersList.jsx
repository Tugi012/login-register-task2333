import { Box, Typography } from "@mui/material";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import BorderCard from "./components/BorderCard";
import { fetchUsers } from "./redux/loginSlice";

function UsersList() {
  const { users  , status } = useSelector((state) => state.auth);
  const dispatch = useDispatch()

  useEffect(()=>{
    if (status === 'idle') {
        dispatch(fetchUsers())
    }
  },[status,dispatch])

  if (status === "loading") return <Typography>Yüklənir...</Typography>;

  
  return <Box>{users.map((user , index)=>(
     <BorderCard key={user.id} users={users} user={user} index={index}/>
  ))}</Box>;
}

export default UsersList;
