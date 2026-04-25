import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { BiSolidLike, BiSolidDislike } from "../components/icons";
import {
  toggleCommentLike,
  toggleTweetLike,
  toggleVideoLike,
} from "../store/Slices/likeSlice";

function Like({
  isLiked,
  likesCount,
  isDisliked,
  dislikesCount,
  tweetId,
  commentId,
  videoId,
  size,
}) {
  const dispatch = useDispatch();

  const [localIsLiked, setLocalIsLiked] = useState(isLiked);
  const [localDisliked, setLocalDisliked] = useState(isDisliked);
  const [localLikesCount, setLocalLikesCount] = useState(likesCount);
  const [localDislikesCount, setLocalDislikesCount] = useState(dislikesCount);

  const dispatchAction = (type) => {
    if (tweetId) dispatch(toggleTweetLike({ tweetId, type }));
    if (commentId) dispatch(toggleCommentLike({ commentId, type }));
    if (videoId) dispatch(toggleVideoLike({ videoId, type }));
  };

  const handleLikeToggle = () => {
    if (localIsLiked) {
      // remove like
      setLocalIsLiked(false);
      setLocalLikesCount((prev) => Math.max(0, prev - 1));
    } else {
      // add like
      setLocalIsLiked(true);
      setLocalLikesCount((prev) => prev + 1);

      // remove dislike if exists
      if (localDisliked) {
        setLocalDisliked(false);
        setLocalDislikesCount((prev) => Math.max(0, prev - 1));
      }
    }

    dispatchAction("like");
  };

  const handleDislikeToggle = () => {
    if (localDisliked) {
      // remove dislike
      setLocalDisliked(false);
      setLocalDislikesCount((prev) => Math.max(0, prev - 1));
    } else {
      // add dislike
      setLocalDisliked(true);
      setLocalDislikesCount((prev) => prev + 1);

      // remove like if exists
      if (localIsLiked) {
        setLocalIsLiked(false);
        setLocalLikesCount((prev) => Math.max(0, prev - 1));
      }
    }

    dispatchAction("dislike");
  };

  useEffect(() => {
    setLocalIsLiked(isLiked);
    setLocalDisliked(isDisliked);
    setLocalLikesCount(likesCount);
    setLocalDislikesCount(dislikesCount);
  }, [isLiked, isDisliked, likesCount, dislikesCount]);

  return (
    <div className="flex">
      <div className="flex items-center gap-1">
        <BiSolidLike
          size={size}
          onClick={handleLikeToggle}
          className={`cursor-pointer hover:bg-gray-700 rounded-full ${
            localIsLiked ? "text-green-500" : "text-white"
          }`}
        />
        <span className="text-xs mr-3">{localLikesCount}</span>
      </div>

      <div className="flex items-center gap-1">
        <BiSolidDislike
          size={size}
          onClick={handleDislikeToggle}
          className={`cursor-pointer hover:bg-gray-700 rounded-full ${
            localDisliked ? "text-red-500" : "text-white"
          }`}
        />
        <span className="text-xs">{localDislikesCount}</span>
      </div>
    </div>
  );
}

export default Like;
