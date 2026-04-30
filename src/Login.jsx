import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, login } from "./redux/loginSlice";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

function Login() {
  const { isAuth, status } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchUsers());
    }
  }, [status, dispatch]);

  useEffect(() => {
    if (isAuth) {
      navigate("/");
    }
  }, [isAuth, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    dispatch(login(data));
  };

  return (
    <Paper elevation={3} sx={{ width: "30%" }}>
      <Typography>Giris</Typography>
      <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
        <TextField
          fullWidth
          label="Name"
          margin="normal"
          {...register("username", {
            required: "Username vacibdir!",
            minLength: {
              value: 3,
              message: "Minimum 3 herf",
            },
          })}
          error={!!errors.username}
          helperText={errors.username?.message}
        ></TextField>
        <TextField
          fullWidth
          label="password"
          margin="normal"
          {...register("password", {
            required: "Bos qoyma gijdlag",
            minLength: {
              value: 6,
              message: "Minimum 6 dene simvol yaz blet!",
            },
          })}
          error={!!errors.password}
          helperText={errors.password?.message}
        ></TextField>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={status === "loading"}
        >
          {status === "loading" ? "yuklenir" : "Login"}
        </Button>
      </Box>
    </Paper>
  );
}

export default Login;
