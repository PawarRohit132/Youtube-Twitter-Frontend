import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getVideoById, getAllVideos } from "../store/Slices/videoSlice";
import {
  CommentList,
  TweetAndComment,
  Video,
  Description,
  Spinner,
  InfiniteScroll,
  Navbar,
  VideoList,
  SideVideoList,
} from "../components";
import {
  cleanUpComments,
  getVideoComments,
} from "../store/Slices/commentSlice";

function VideoDetail() {
  const dispatch = useDispatch();
  const { videoId } = useParams();
  const video = useSelector((state) => state.video.video);
  
  const videos = useSelector((state) => state.video.videos.docs);

  const comments = useSelector((state) => state.comment.comments);

  

  const totalComments = useSelector((state) => state.comment?.totalComments);
  const hasNextPage = useSelector((state) => state.comment?.hasNextPage);
  const loading = useSelector((state) => state.comment?.loading);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (videoId) {
      setPage(1);
      dispatch(getVideoById({ videoId }));
      dispatch(getVideoComments({ videoId, page: 1 }));
      dispatch(getAllVideos({ page: 1, limit: 10 }));
    }

    return () => dispatch(cleanUpComments());
  }, [videoId]);

  const fetchMoreComments = useCallback(() => {
    if (!loading && hasNextPage) {
      dispatch(getVideoComments({ videoId, page: page + 1 }));
      setPage((prev) => prev + 1);
    }
  }, [page, loading, hasNextPage, dispatch, videoId]);

  return (
    <>
      <Navbar />

      <div className="flex flex-col lg:flex-row gap-6 px-2 sm:px-5 mt-3">
        {/* LEFT SIDE */}
        <div className="w-full lg:w-[68%] flex flex-col gap-4">
          {/* Video */}
          <Video src={video?.videoFile?.url} poster={video?.thumbnail?.url} />

          {/* Title + Description */}
          <Description
            avatar={video?.owner?.avatar}
            channelName={video?.owner?.username}
            createdAt={video?.createdAt}
            description={video?.description}
            isSubscribed={video?.owner?.isSubscribed}
            likesCount={video?.likesCount}
            subscribersCount={video?.owner?.subscribersCount}
            title={video?.title}
            views={video?.views}
            key={video?._id}
            isLiked={video?.isLiked}
            videoId={video?._id}
            channelId={video?.owner?._id}
            isDisLiked={video?.isDisLiked}
            dislikesCount={video?.dislikesCount}
          />

          {/* COMMENTS */}
          <div className="text-white font-semibold mt-2">
            {totalComments} Comments
          </div>

          <TweetAndComment comment={true} videoId={video?._id} />

          <InfiniteScroll
            fetchMore={fetchMoreComments}
            hasNextPage={hasNextPage}
          >
            <div className="flex flex-col gap-2">
              {comments?.map((comment) => (
                <CommentList
                  key={comment?._id}
                  avatar={comment?.owner?.avatar}
                  commentId={comment?._id}
                  content={comment?.content}
                  createdAt={comment?.createdAt}
                  fullname={comment?.owner?.fullname}
                  isLiked={comment?.isLiked}
                  likesCount={comment?.likesCount}
                  isDisLiked={comment?.isDisLiked}
                  dislikesCount={comment?.dislikesCount}
                  username={comment?.owner?.username}
                />
              ))}

              {loading && (
                <div className="w-full flex justify-center items-center">
                  <Spinner width={10} />
                </div>
              )}
            </div>
          </InfiniteScroll>
        </div>

        {/* RIGHT SIDE (Suggested Videos) */}

        <div className="hidden border border-gray-700 rounded-2xl lg:flex flex-col w-[380px] max-h-[calc(100vh-80px)] overflow-y-auto gap-1 pr-2">
          {videos.map((video) => (
            <SideVideoList
              key={video?._id}
              thumbnail={video?.thumbnail?.url}
              channelName={video?.ownerDetails?.username}
              duration={video?.duration}
              title={video?.title}
              views={video?.views}
              createdAt={video?.createdAt}
              videoId={video?._id}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default VideoDetail;
