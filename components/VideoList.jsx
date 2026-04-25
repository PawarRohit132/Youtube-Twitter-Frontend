import React from "react";
import { timeAgo, formatDuration } from "../helpers/timeAgo.js";
import { useNavigate } from "react-router-dom";

function VideoList({
  thumbnail,
  duration,
  title,
  views = 0,
  avatar,
  channelName,
  createdAt,
  videoId,
}) {
  const navigate = useNavigate();

  const handleAvatarClick = (e) => {
    e.stopPropagation();
    navigate(`/channel/${channelName}`);
  };

  return (
    <div
      className="w-full sm:p-2 cursor-pointer group rounded-xl transition duration-200 hover:bg-zinc-900"
      onClick={() => navigate(`/watch/${videoId}`)}
    >
      {/* THUMBNAIL */}
      <div className="relative sm:h-60 h-48 overflow-hidden rounded-xl">
        <img
          src={thumbnail}
          className="object-cover w-full h-full rounded-xl"
        />

        {/* DURATION */}
        <span className="absolute bottom-2 right-2 rounded bg-black/80 text-xs px-1.5 py-0.5">
          {formatDuration(duration)}
        </span>
      </div>

      {/* CONTENT */}
      <div className="flex items-start py-3 px-2 gap-3">
        {avatar && (
          <div onClick={handleAvatarClick}>
            <img
              src={avatar}
              className="w-9 h-9 rounded-full object-cover border border-zinc-700"
            />
          </div>
        )}

        <div className="flex flex-col">
          <h2 className="font-semibold text-sm leading-snug line-clamp-2 group-hover:text-white">
            {title}
          </h2>

          {channelName && (
            <p className="text-xs text-gray-400 mt-1">{channelName}</p>
          )}

          <div className="text-xs text-gray-400">
            {views} views • {timeAgo(createdAt)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoList;
