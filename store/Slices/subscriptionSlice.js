import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../helpers/axiosInstance";
import toast from "react-hot-toast";

const initialState = {
  loading: false,
  subscribed: [],
  channelSubscribers: [],
  mySubscriptions: [],
};

export const toggleSubscription = createAsyncThunk(
  "toggleSubscription",
  async (channelId) => {
    try {
      const response = await axiosInstance.post(
        `/api/v1/subscriptions/c/t/${channelId}`,
      );
      return response.data.data.subscribed;
    } catch (error) {
      toast.error(error?.response?.data?.error);
      throw error;
    }
  },
);

export const getUserChannelSubscribers = createAsyncThunk(
  "getUserChannelSubscribers",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `/api/v1/subscriptions/c/userChannelSubscribers/${userId}`,
      );
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const getSubscribedChannels = createAsyncThunk(
  "getSubscribedChannels",
  async (channelId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `/api/v1/subscriptions/c/subscribedChannels/${channelId}`,
      );

      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

const subscriptionSlice = createSlice({
  name: "subscription",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(toggleSubscription.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(toggleSubscription.fulfilled, (state, action) => {
      state.loading = false;
      state.subscribed = action.payload;
    });
    builder.addCase(getUserChannelSubscribers.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getUserChannelSubscribers.fulfilled, (state, action) => {
      state.loading = false;
      state.channelSubscribers = action.payload;
    });
    builder.addCase(getSubscribedChannels.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getSubscribedChannels.fulfilled, (state, action) => {
      state.loading = false;
      state.mySubscriptions = action.payload;

      // state.mySubscriptions = action.payload.filter(
      //     (subscription) => subscription?.subscribedChannel?.latestVideo
      // );
    });
  },
});

export default subscriptionSlice.reducer;
