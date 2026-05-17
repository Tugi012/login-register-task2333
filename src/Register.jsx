import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import * as yup from "yup";
import { registerUser } from "./redux/loginSlice";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object().shape({
  username: yup
    .string()
    .required("bos qala bilmez")
    .min(3, "minimum 3 simvol")
    .max(10, "max 10 "),
  password: yup.string().required("koduvu yaz!!!").min(6, "6 dene yaz!!!!"),
  confirmPassword: yup
    .string()
    .required("tekrar sifre yazilamlidi")
    .oneOf([yup.ref("password"), null], "sifreler eyni deil"),
  gender: yup.string().required("cinsivi sec !!!"),
});

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users, status } = useSelector((state) => state.auth);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
      gender: "",
    },
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    const { confirmPassword, ...newUser } = data;

    const checkName = users.some((u) => u.username === newUser.username);

    if (checkName) {
      return alert("eyni addan var");
    }
    dispatch(registerUser(newUser));
    alert("Qeydiyyat uğurludur! Giriş səhifəsinə yönləndirilirsiniz.");
  };

  return (
    <Paper
      elevation={3}
      sx={{
        width: "30%",
        backgroundColor: "rgba(127, 75, 176, 0.26)",
        width: "40%",
        margin: "auto",
        minHeight: "80vh",
      }}
    >
      <Typography sx={{ textAlign: "center", pt: 2 }}>Giris</Typography>
      <Box
        component={"form"}
        onSubmit={handleSubmit(onSubmit)}
        sx={{ gap: 5, display: "flex", flexDirection: "column", p: 2 }}
      >
        <TextField
          fullWidth
          label="Name"
          {...register("username")}
          error={!!errors.username}
          helperText={errors.username?.message}
        ></TextField>
        <TextField
          fullWidth
          label="password"
          {...register("password")}
          error={!!errors.password}
          helperText={errors.password?.message}
        ></TextField>

        <TextField
          fullWidth
          label={"Confirm password"}
          {...register("confirmPassword")}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
        ></TextField>

        <FormControl>
          <InputLabel>Gender</InputLabel>

          <Controller
            name="gender"
            control={control}
            rules={{ required: "Cinsiyyət seçilməlidir" }}
            render={({ field }) => (
              <Select {...field} label="gender">
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
              </Select>
            )}
          ></Controller>
          <Typography variant="caption" color="error" sx={{ ml: 2, mt: 0.5 }}>
            {errors.gender?.message}
          </Typography>
        </FormControl>

        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={status === "loading"}
        >
          Register
        </Button>
      </Box>
    </Paper>
  );
}

export default Register;
