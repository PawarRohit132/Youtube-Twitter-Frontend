import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../helpers/axiosInstance";
import toast from "react-hot-toast";

const initialState = {
  loading: false,
  likedVideos: [],
  videoReactions: {},
  tweetReactions: {},
  commentReactions: {},
  getLikedVideosError: null,
  toggleLikedVideosError: null,
  toggleLikedTweetsError: null,
  toggleLikedCommentsError: null,
  getLikedVideosError: null,
};

export const toggleVideoLike = createAsyncThunk(
  "toggleVideoLike",
  async ({ videoId, type }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `api/v1/likes/toggel/v/${videoId}`,
        { type },
      );
      
      return response.data.data;
    } catch (error) {
      rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const toggleTweetLike = createAsyncThunk(
  "toggleTweetLike",
  async ({ tweetId, type }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `/api/v1/likes/toggel/t/${tweetId}`,
        { type },
      );

      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const toggleCommentLike = createAsyncThunk(
  "toggleCommentLike",
  async ({commentId, type},{rejectWithValue}) => {
    try {
      const response = await axiosInstance.post(
        `api/v1/likes/toggel/c/${commentId}`,
        { type },
      );
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
     
    }
  },
);

export const getLikedVideos = createAsyncThunk(
  "getLikedVideos",
  async (data, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`api/v1/likes/videos`);
      data;
      toast.success("Liked fetched ");

      return response.data.data;
    } catch (error) {
      rejectWithValue(error?.response?.data?.error);
    }
  },
);

const likeSlice = createSlice({
  name: "like",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(toggleVideoLike.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(toggleVideoLike.fulfilled, (state, action) => {
      
      state.loading = false;
      const { videoId, isLiked, isDisliked, likesCount, dislikesCount } =
        action.payload;
      state.videoReactions[videoId] = {
        isLiked,
        isDisliked,
        likesCount,
        dislikesCount,
      };
    });
    builder.addCase(toggleVideoLike.rejected, (state, action) => {
      state.loading = false;
      state.toggleLikedVideosError = action.payload;
    });
    builder.addCase(toggleTweetLike.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(toggleTweetLike.fulfilled, (state, action) => {
      state.loading = false;
      const { tweetId, isLiked, isDisliked, likesCount, dislikesCount } =
        action.payload;
      state.tweetReactions[tweetId] = {
        isLiked,
        isDisliked,
        likesCount,
        dislikesCount,
      };
    });
    builder.addCase(toggleTweetLike.rejected, (state, action) => {
      state.loading = false;
      state.toggleLikedTweetsError = action.payload;
    });
    builder.addCase(toggleCommentLike.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(toggleCommentLike.fulfilled, (state, action) => {
      state.loading = false;
      const { commentId, isLiked, isDisliked, likesCount, dislikesCount } =
        action.payload;
      state.commentReactions[commentId] = {
        isLiked,
        isDisliked,
        likesCount,
        dislikesCount,
      };
    });
    builder.addCase(toggleCommentLike.rejected, (state, action) => {
      state.loading = false;
      state.toggleLikedCommentsError = action.payload;
    });
    builder.addCase(getLikedVideos.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getLikedVideos.fulfilled, (state, action) => {
      state.loading = false;
      state.likedVideos = action.payload;
    });
    builder.addCase(getLikedVideos.rejected, (state, action) => {
      state.loading = false;
      state.getLikedVideosError = action.payload;
    });
  },
});

export default likeSlice.reducer;
