import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchUsers = createAsyncThunk("auth/fetchUsers", async () => {
  const response = await axios.get("http://localhost:3005/users");
  return response.data;
});

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (newUser) => {
    const response = await axios.post("http://localhost:3005/users", newUser);
    return response.data;
  },
);

export const deleteUser = createAsyncThunk(
  "auth/deleteUser",
  async (id, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      if (!auth.user || String(auth.user.id) !== '12') {
        return rejectWithValue('silmek ucun yetkiniz yoxdu')
      }
      await axios.delete("http://localhost:3005/users/" + id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data) || error.message
    }
  },
);

export const editUser = createAsyncThunk(
  "auth/edituser",
  async ({ updateData, id }) => {
    const response = await axios.patch(
      `http://localhost:3005/users/${id}`,
      updateData,
    );
    return response.data;
  },
);

export const loginSlice = createSlice({
  name: "auth",
  initialState: {
    users: [],
    user: JSON.parse(localStorage.getItem("user")) || null,
    isAuth: !!JSON.parse(localStorage.getItem("user")),
    status: "idle",
    error: null,
  },
  reducers: {
    login: (state, action) => {
      const { username, password } = action.payload;
      const findUser = state.users.find(
        (u) => u.username === username && u.password === password,
      );
      if (findUser) {
        localStorage.setItem("user", JSON.stringify(findUser));
        state.isAuth = true;
        state.user = findUser;
      } else {
        alert("Username və ya şifrə səhvdir");
      }
    },
    logout: (state) => {
      localStorage.removeItem("user");
      state.user = null;
      state.isAuth = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "error";
        state.error = action.error.message;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuth = true;
        localStorage.setItem("user", JSON.stringify(action.payload));
        state.users.push(action.payload);
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter((u) => u.id !== action.payload);
        if (state.user && String(state.user.id) === String(action.payload)) {
          state.isAuth = false;
          state.user = null;
          localStorage.clear();
        }
      })
      .addCase(editUser.fulfilled, (state, action) => {
        state.users = state.users.map((u) =>
          String(u.id) === String(action.payload.id) ? action.payload : u,
        );
        if (state.user && String(state.user.id) === String(action.payload.id)) {
          state.user = action.payload;
          localStorage.setItem("user", JSON.stringify(action.payload));
        }
      });
  },
});

export const { login, logout } = loginSlice.actions;

export default loginSlice.reducer;
