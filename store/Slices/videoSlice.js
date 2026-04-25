import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../helpers/axiosInstance";
import toast from "react-hot-toast";
import { BASE_URL } from "../../constants";

const initialState = {
  loading: false,
  uploading: false,
  uploaded: false,
  deleted: false,
  getAllVideosError: null,
  publishAvideoError: null,
  updateAVideoError: null,
  deleteAVideoError: null,
  getVideoByIdError: null,
  getChannelVideosError: null,
  togglePublishStatusError: null,
  videos: {
    docs: [],
    hasNextPage: false,
  },
  video: null,
  publishToggled: false,
};

export const getAllVideos = createAsyncThunk(
  "getAllVideos",
  async (
    { userId, sortBy, sortType, query, page = 1, limit = 10 },
    { rejectWithValue },
  ) => {
    try {
      const response = await axiosInstance.get("/api/v1/videos", {
        params: {
          userId,
          query,
          page,
          limit,
          sortBy,
          sortType,
        },
      });

      return response.data.data; // { docs, hasNextPage, ... }
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.error || "Something went wrong",
      );
    }
  },
);

export const publishAvideo = createAsyncThunk(
  "publishAvideo",
  async (data, { rejectWithValue }) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("videoFile", data.videoFile[0]);
    formData.append("thumbnail", data.thumbnail[0]);

    try {
      const response = await axiosInstance.post("/api/v1/videos", formData);
      toast.success("Video Uploaded successfully");

      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const updateAVideo = createAsyncThunk(
  "updateAVideo",
  async ({ videoId, data }, { rejectWithValue }) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("thumbnail", data.thumbnail[0]);

    try {
      const response = await axiosInstance.patch(
        `/api/v1/videos/${videoId}`,
        formData,
      );
      toast.success("Video Details Change successfully");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const deleteAVideo = createAsyncThunk(
  "deleteAVideo",
  async (videoId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(`/api/v1/videos/${videoId}`);
      toast.success("Video deleted Successfully");

      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const getVideoById = createAsyncThunk(
  "getVideoById",
  async ({ videoId }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/api/v1/videos/${videoId}`);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const getChannelVideos = createAsyncThunk(
  "getChannelVideos",
  async ({ rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/api/v1/dashboard/videos");

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.error || "something went wrong",
      );
    }
  },
);

export const togglePublishStatus = createAsyncThunk(
  "togglePublishStatus",
  async (videoId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `/api/v1/videos/toggle/publish/${videoId}`,
      );

      return response.data.data.video.isPublished;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

const videoSlice = createSlice({
  name: "video",
  initialState,
  reducers: {
    updateUploadState: (state) => {
      state.uploading = false;
      state.uploaded = false;
    },
    makeVideosNull: (state) => {
      state.videos.docs = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getAllVideos.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getAllVideos.fulfilled, (state, action) => {
      state.loading = false;

      if (action.meta.arg.page === 1) {
        state.videos.docs = action.payload.docs;
      } else {
        state.videos.docs = [...state.videos.docs, ...action.payload.docs];
      }

      state.videos.hasNextPage = action.payload.hasNextPage;
    });
    builder.addCase(publishAvideo.pending, (state) => {
      state.uploading = true;
    });
    builder.addCase(publishAvideo.fulfilled, (state) => {
      state.uploading = false;
      state.uploaded = true;
    });
    builder.addCase(updateAVideo.pending, (state) => {
      state.uploading = true;
    });
    builder.addCase(updateAVideo.fulfilled, (state, action) => {
      state.uploading = false;
      state.uploaded = true;
      state.video = action.payload;
    });
    builder.addCase(updateAVideo.rejected, (state, action) => {
      state.uploading = false;
      state.uploaded = false;
      state.updateAVideoError = action.payload;
    });
    builder.addCase(deleteAVideo.pending, (state) => {
      state.loading = true;
      state.deleted = false;
    });
    builder.addCase(deleteAVideo.fulfilled, (state) => {
      state.loading = false;
      state.deleted = true;
      console.log(state);
    });
    builder.addCase(deleteAVideo.rejected, (state, action) => {
      state.loading = false;
      state.deleted = false;
      state.deleteAVideoError = action.payload;
    });
    builder.addCase(getVideoById.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getVideoById.fulfilled, (state, action) => {
      state.loading = false;
      state.video = action.payload;
    });
    builder.addCase(togglePublishStatus.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(togglePublishStatus.fulfilled, (state, action) => {
      state.publishToggled = action.payload;
    });
    builder.addCase(togglePublishStatus.rejected, (state, action) => {
      ((state.loading = false),
        (state.togglePublishStatusError = action.payload));
    });
    builder.addCase(getChannelVideos.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getChannelVideos.fulfilled, (state, action) => {
      state.loading = false;
      state.videos.docs = action.payload;
      state.videos.hasNextPage = false;
    });
  },
});

export const { updateUploadState, makeVideosNull } = videoSlice.actions;

export default videoSlice.reducer;
