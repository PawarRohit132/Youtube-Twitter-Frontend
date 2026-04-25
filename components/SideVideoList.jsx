import React from "react";
import { timeAgo, formatDuration } from "../helpers/timeAgo.js";
import { useNavigate } from "react-router-dom";

function SideVideoList({
  thumbnail,
  duration,
  title,
  views = 0,
  channelName,
  createdAt,
  videoId,
}) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/watch/${videoId}`)}
      className="flex gap-3 p-2 cursor-pointer rounded-xl hover:bg-white/5 transition duration-200 "
    >
      {/* THUMBNAIL */}
      <div className="relative w-[168px] h-[94px] min-w-[168px] rounded-xl overflow-hidden">
        <img
          src={thumbnail}
          alt="thumbnail"
          className="w-full h-full object-cover"
        />

        {/* DURATION */}
        <span className="absolute bottom-1 right-1 bg-slate-900 text-white text-[11px] px-1.5 py-[1px] rounded">
          {formatDuration(duration)}
        </span>
      </div>

      {/* CONTENT */}
      <div className="flex flex-col justify-start flex-1">
        <h2 className="text-sm font-medium text-white leading-snug line-clamp-2">
          {title}
        </h2>

        <p className="text-xs text-gray-400 mt-1 line-clamp-1">
          {channelName}
        </p>

        <p className="text-xs text-gray-400">
          {views} views • {timeAgo(createdAt)}
        </p>
      </div>
    </div>
  );
}

export default SideVideoList;