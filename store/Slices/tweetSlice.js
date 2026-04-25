import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../helpers/axiosInstance";
import toast from "react-hot-toast";
import { toggleTweetLike } from "./likeSlice";

const initialState = {
  loading: false,
  tweets: [],
  tweetReactions: {},
  getTweetsError: null,
  createTweetsError: null,
  deleteTweetsError: null,
  getAllTweetsError: null,
};

export const createTweet = createAsyncThunk(
  "createTweet",
  async (content, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/api/v1/tweets", content);
      toast.success("Tweet create successfully");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.data?.error);
    }
  },
);

export const editTweet = createAsyncThunk(
  "editTweet",
  async ({ tweetId, content }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/api/v1/tweets/${tweetId}`, {
        content,
      });
      toast.success("Tweet edited successfully");
      console.log(response);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const deleteTweet = createAsyncThunk(
  "deleteTweet",
  async (tweetId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(`/api/v1/tweets/${tweetId}`);

      toast.success("Tweet deleted successfully");
      return response.data.data.tweetId;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const getUserTweets = createAsyncThunk(
  "getUserTweets",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/api/v1/tweets/user/${userId}`);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.data?.error);
    }
  },
);

export const getAllTweets = createAsyncThunk(
  "getAllTweets",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `/api/v1/tweets/alltweets/user/${userId}`,
      );
      toast.success("All Tweets fetched successfully");
      console.log(response);
      
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.data?.error);
    }
  },
);

const tweetSlice = createSlice({
  name: "tweet",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getUserTweets.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getUserTweets.fulfilled, (state, action) => {
      state.loading = false;

      const newTweets = action.payload;

      state.tweets = newTweets.map((tweet) => {
        const existing = state.tweets.find((t) => t._id === tweet._id);

        return {
          ...tweet,
          ...(existing || {}),
        };
      });
    });
    builder.addCase(getUserTweets.rejected, (state, action) => {
      state.loading = false;
      state.tweets = null;
      state.getTweetsError = action.payload;
    });
    builder.addCase(createTweet.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(createTweet.fulfilled, (state, action) => {
      state.loading = false;

      state.tweets.unshift(action.payload);
    });
    builder.addCase(createTweet.rejected, (state, action) => {
      state.loading = false;
      state.createTweetsError = action.payload;
    });
    builder.addCase(deleteTweet.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(deleteTweet.fulfilled, (state, action) => {
      ((state.loading = false),
        (state.tweets = state.tweets.filter(
          (tweet) => tweet._id !== action.payload,
        )));
    });
    builder.addCase(deleteTweet.rejected, (state, action) => {
      state.tweets = null;
      state.loading = false;
      state.deleteTweetsError = action.payload;
    });
    builder.addCase(editTweet.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(editTweet.fulfilled, (state, action) => {
      ((state.loading = false),
        (state.tweets.message = action.payload.message));
    });
    builder.addCase(getAllTweets.pending, (state) => {
      state.loading = false;
    });
    builder.addCase(getAllTweets.fulfilled, (state, action) => {
      console.log(action.payload);
      
      state.loading = false;
      const newTweets = action.payload;

      state.tweets = newTweets.map((tweet) => {
        const existing = state.tweets.find((t) => t._id === tweet._id);

        return {
          ...existing, // old data
          ...tweet, // new data overwrite karega
        };
      });
    });
    builder.addCase(getAllTweets.rejected, (state, action) => {
      state.loading = false;
      state.getAllTweetsError = action.payload;
    });
  },
});

export const { addTweet } = tweetSlice.actions;

export default tweetSlice.reducer;
