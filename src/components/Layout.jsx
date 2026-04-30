import React from "react";
import {
  Box,
  AppBar,
  Button,
  Toolbar,
  Container,
  Typography,
} from "@mui/material";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/loginSlice";

function Layout() {
  const { user, isAuth } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAuth = () => {
    if (isAuth) {
      dispatch(logout());
      navigate("/");
    } else {
      navigate("/login");
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar sx={{ position: "static" }}>
        <Toolbar>
          <Button color="danger" sx={{}} onClick={handleAuth}>
            {isAuth ? "exit" : "login"}
          </Button>

          {isAuth ? (
            ""
          ) : (
            <Button
              color="inherit"
              component={NavLink}
              to="/register"
              sx={{ mr: 4, backgroundColor: "#5c5c5c" }}
            >
              Register
            </Button>
          )}

          <Button
            component={NavLink}
            color="inherit"
            to={"/"}
            sx={{ "&.active": { color: "red" } }}
          >
            Home
          </Button>
            <Button
              component={NavLink}
              color="inherit"
              to={"/userlist"}
              sx={{ "&.active": { color: "red" } }}
            >User List</Button>
          {isAuth && user ? (
            <>
            <Typography color="red"  sx={{marginLeft:'auto'}}>Salamlar! {user.username}</Typography>
            </>
          ) : (
            ""
          )}
        </Toolbar>
      </AppBar>

      <Container sx={{ my: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}

export default Layout;
