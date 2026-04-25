import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../helpers/axiosInstance";
import toast from "react-hot-toast";

const initialState = {
  loading: false,
  status: false,
  userData: null,
  signupError: null,
  loginError: null,
  logoutError: null,
  getUserError: null,
  updatePasswordError: null,
  updateAvatarError: null,
  updateCoverImgError: null,
  updateUserDetailsError: null,
  updatePasswordError: null,
};

export const createAccount = createAsyncThunk("register", async (data) => {
  const formData = new FormData();
  formData.append("avatar", data.avatar[0]);
  formData.append("username", data.username);
  formData.append("email", data.email);
  formData.append("password", data.password);
  formData.append("fullname", data.fullname);
  if (data.coverImage) {
    formData.append("coverImage", data.coverImage[0]);
  }

  try {
    const response = await axiosInstance.post(
      "/api/v1/users/register",

      formData,
      { withCredentials: true },
    );
    console.log(response.data);
    toast.success("Registered successfully!!!");
    return response.data;
  } catch (error) {
    return rejectWithValue(
      error.response?.data?.message || "something went wrong",
    );
  }
});

export const userLogin = createAsyncThunk(
  "login",
  async (data, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/users/login`, data, {
        withCredentials: true,
      });
      const username = response.data.data.user.username;

      toast.success(`${username} login succssfully`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "something went wrong",
      );
    }
  },
);

export const userLogout = createAsyncThunk("logout", async () => {
  try {
    const response = await axiosInstance.post("/api/v1/users/logout");
    const username = response.data.data.user.username;
    toast.success(`${username} logout successfully`);
    return response.data;
  } catch (error) {
    return rejectWithValue(
      error.response?.data?.message || "something went wrong",
    );
  }
});

export const refreshAccessToken = createAsyncThunk(
  "refreshAccessToken",
  async (data) => {
    try {
      const response = await axiosInstance.post(
        "/api/v1/users/refresh-token",
        data,
        { withCredentials: true },
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "something went wrong",
      );
    }
  },
);

export const changePassword = createAsyncThunk(
  "changePassword",
  async (data) => {
    try {
      const response = await axiosInstance.post(
        "/api/v1/users/change-password",
        data,
      );
      toast.success("Password change successfully");

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "something went wrong",
      );
    }
  },
);

export const getCurrentUser = createAsyncThunk("getCurrentUser", async () => {
  const response = await axiosInstance.get("/api/v1/users/getcurrent-user", {
    withCredentials: true,
  });
  return response.data.data;
});

export const updateAvatar = createAsyncThunk("updateAvatar", async (avatar) => {
  try {
    const response = await axiosInstance.patch("/users/update-avatar", avatar);
    toast.success("Updated details successfully!!!");
    return response.data.data;
  } catch (error) {
    return rejectWithValue(
      error.response?.data?.message || "something went wrong",
    );
  }
});

export const updateCoverImg = createAsyncThunk(
  "updateCoverImg",
  async (coverImage) => {
    try {
      const response = await axiosInstance.patch(
        "/api/v1/users/cover-image",
        coverImage,
      );
      toast.success(response.data?.message);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "something went wrong",
      );
    }
  },
);

export const updateUserDetails = createAsyncThunk(
  "updateUserDetails",
  async (data, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        "/api/v1/users/update-account",
        data,
      );
      toast.success("Updated details successfully!!!");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "something went wrong",
      );
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(createAccount.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(createAccount.fulfilled, (state) => {
      state.loading = false;
    });
    builder.addCase(createAccount.rejected, (state, action) => {
      state.loading = false;
      state.userData = null;
      state.status = false;
      state.signupError = action.payload;
    });
    builder.addCase(userLogin.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(userLogin.fulfilled, (state, action) => {
      state.loading = false;
      state.status = true;
      state.userData = action.payload;
    });
    builder.addCase(userLogin.rejected, (state, action) => {
      state.loading = false;
      state.status = false;
      state.userData = null;
      state.loginError = action.payload;
    });

    builder.addCase(userLogout.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(userLogout.fulfilled, (state) => {
      state.loading = false;
      state.status = false;
      state.userData = null;
    });
    builder.addCase(userLogout.rejected, (state, action) => {
      state.loading = false;
      state.status = false;
      state.userData = null;
      state.logoutError = action.payload;
    });
    builder.addCase(getCurrentUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getCurrentUser.fulfilled, (state, action) => {
      state.loading = false;
      state.status = true;
      state.userData = action.payload;
    });
    builder.addCase(getCurrentUser.rejected, (state, action) => {
      state.loading = false;
      state.status = false;
      state.userData = null;
      state.getUserError = action.payload;
    });
    builder.addCase(changePassword.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(changePassword.fulfilled, (state, action) => {
      ((state.loading = false),
        (state.status = true),
        (state.userData = action.payload));
    });
    builder.addCase(changePassword.rejected, (state, action) => {
      ((state.loading = false),
        (state.status = false),
        (state.userData = null));
      state.updatePasswordError = action.payload;
    });
    builder.addCase(updateAvatar.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(updateAvatar.fulfilled, (state, action) => {
      state.loading = false;
      state.status = true;
      state.userData = action.payload;
    });
    builder.addCase(updateAvatar.rejected, (state, action) => {
      state.loading = false;
      state.status = false;
      state.updateAvatarError = action.payload;
    });
    builder.addCase(updateCoverImg.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(updateCoverImg.fulfilled, (state, action) => {
      state.loading = false;
      state.status = true;
      state.userData = action.payload;
    });
    builder.addCase(updateCoverImg.rejected, (state, action) => {
      state.loading = false;
      state.status = false;
      state.updateCoverImgError = action.payload;
    });
    builder.addCase(updateUserDetails.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(updateUserDetails.fulfilled, (state, action) => {
      console.log(action.payload);

      state.loading = false;
      state.status = true;
      state.userData = action.payload;
    });
    builder.addCase(updateUserDetails.rejected, (state, action) => {
      state.loading = false;
      state.status = false;
      state.updateUserDetailsError = action.payload;
    });
  },
});

// export const { updateUser } = authSlice.actions;

export default authSlice.reducer;
