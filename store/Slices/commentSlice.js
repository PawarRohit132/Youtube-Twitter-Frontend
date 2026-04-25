import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../helpers/axiosInstance";
import toast from "react-hot-toast";
import { BASE_URL } from "../../constants";

const initialState = {
  loading: false,
  comments: [],
  totalComments: null,
  hasNextPage: false,
  createACommentError: null,
  editACommentError: null,
  deleteACommentError: null,
  getVideoCommentsError: null,
};

export const createAComment = createAsyncThunk(
  "createAComment",
  async ({ videoId, content }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`api/v1/comments/${videoId}`, {
        content,
      });
      toast.success("Comment create successfully");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const editAComment = createAsyncThunk(
  "editAComment",
  async ({ commentId, content }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/comment/c/${commentId}`, {
        content,
      });
      toast.success("Comment edited successfully");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const deleteAComment = createAsyncThunk(
  "deleteAComment",
  async (commentId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(
        `api/v1/comments/c/${commentId}`,
      );
      toast.success("Comment deleted successfully");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

export const getVideoComments = createAsyncThunk(
  "getVideoComments",
  async ({ videoId, page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`api/v1/comments/${videoId}`, {
        params: { page, limit },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error);
    }
  },
);

const commentSlice = createSlice({
  name: "comment",
  initialState,
  reducers: {
    cleanUpComments: (state) => {
      state.comments = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getVideoComments.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getVideoComments.fulfilled, (state, action) => {
      state.loading = false;

      const data = action.payload?.data;

      const page = data?.page || 1;

      if (page === 1) {
        // first load
        state.comments = data?.docs || [];
      } else {
        // next pages (append)
        state.comments = [...state.comments, ...(data?.docs || [])];
      }

      state.totalComments = data?.totalDocs || 0;
      state.hasNextPage = data?.hasNextPage || false;
    });
    builder.addCase(getVideoComments.rejected, (state, action) => {
      state.loading = false;
      state.getVideoCommentsError = action.payload;
    });
    builder.addCase(createAComment.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(createAComment.fulfilled, (state, action) => {
      console.log(action.payload);

      state.loading = false;
      state.comments.unshift(action.payload);
      state.totalComments++;
    });
    builder.addCase(createAComment.rejected, (state, action) => {
      state.loading = false;
      state.createACommentError = action.payload;
    });
    builder.addCase(deleteAComment.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(deleteAComment.fulfilled, (state, action) => {
      state.comments = state.comments.filter(
        (comment) => comment._id !== action.payload.commentId,
      );
      state.totalComments--;
    });
    builder.addCase(deleteAComment.rejected, (state, action) => {
      state.loading = false;
      state.deleteACommentError = action.payload;
    });
  },
});

export const { cleanUpComments } = commentSlice.actions;

export default commentSlice.reducer;
