import {
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import React, { use, useState } from "react";
import { useDispatch } from "react-redux";
import { deleteUser, editUser } from "../redux/loginSlice";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import AdminControl from "./AdminControl";

const schema = yup.object().shape({
  username: yup
    .string()
    .required("bos qala bilmez")
    .min(3, "en az 3 simvoldan")
    .max(10, "max 10 simvoldan "),
  password: yup
    .string()
    .required("bos qala bilmez")
    .min(6, "6 simvolda az ola bilmez"),
  gender: yup.string().required("ikisinnen birini secin"),
});

function BorderCard({ users, user, index }) {
  const { username, gender, password, id } = user;
  const dispatch = useDispatch();

  const [isEdit, setIsEdit] = useState(false);
  const {
    register,
    control,
    watch,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: user.username,
      gender: user.gender,
      password: user.password,
    },
    resolver: yupResolver(schema)
  });

  const handleDelete = async () => {
    try {
      dispatch(deleteUser(id)).unwrap();
    } catch (error) {
      alert("Xəta baş verdi: " + error);
    }
  };

  const handleEdit = (data) => {
    const isControl = users.some(
      (u) => u.username === data.username && u.id !== id,
    );
    if (isControl) {
      alert("bu ad halhazirda movcuddu");
      return;
    }
    dispatch(editUser({ updateData: data, id }));
    setIsEdit(false);
    reset(data);
  };

  return (
    <Box
      sx={{ display: "flex", textAlign: "center" }}
      component={"form"}
      onSubmit={handleSubmit(handleEdit)}
    >
      <Box sx={{ border: 1, p: 1, minWidth: "60px" }}>{index + 1 + ")"}</Box>
      <Box sx={{ border: 1, p: 1, minWidth: "100px" }}>
        {isEdit ? (
          <TextField
            size="small"
            sx={{ width: "100px" }}
            {...register("username")}
            error={!!errors.username}
            helperText={errors.username?.message}
          ></TextField>
        ) : (
          <Typography variant="h6">{username}</Typography>
        )}
      </Box>
      <Box sx={{ border: 1, p: 1, width: "100px" }}>
        {isEdit ? (
          <Controller
            control={control}
            name="gender"
            render={({ field }) => (
              <Select {...field} size="small" sx={{ width: "80px" }}>
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
              </Select>
            )}
          ></Controller>
        ) : (
          <Typography variant="h6">{gender}</Typography>
        )}
      </Box>
      <Box sx={{ border: 1, p: 1, width: "120px" }}>
        {isEdit ? (
          <TextField
            size="small"
            sx={{ width: "100px" }}
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          ></TextField>
        ) : (
          <Typography variant="h6">{password}</Typography>
        )}
      </Box>
      <AdminControl>
        {isEdit ? (
          <Button type="submit" color="success">
            Save
          </Button>
        ) : (
          <Box>
            <Button color="error" onClick={handleDelete}>
              delete
            </Button>

            <Button color="info" onClick={() => setIsEdit(true)}>
              edit
            </Button>
          </Box>
        )}
      </AdminControl>
    </Box>
  );
}

export default BorderCard;
