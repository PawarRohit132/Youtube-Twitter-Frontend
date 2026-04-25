import React, { useEffect } from "react";
import { TweetsList, TweetAndComment } from "../components/index.js";
import { useSelector, useDispatch } from "react-redux";
import { getAllTweets, createTweet } from "../store/Slices/tweetSlice.js";

function AllTweets() {
  const dispatch = useDispatch();
  const authId = useSelector((state) => state.auth?.userData?._id);
  const userId = useSelector((state) => state.user?.profileData?._id);
  const tweets = useSelector((state) => state.tweet.tweets);
  console.log(tweets);
  

  

  useEffect(() => {
    dispatch(getAllTweets());
  }, [dispatch]);

  return (
    <div>
      {authId === userId && <TweetAndComment tweet={true}/>}
      {tweets.map((tweet) => (
        <TweetsList
          key={tweet?._id}
          avatar={tweet?.owner?.avatar}
          content={tweet?.content}
          createdAt={tweet?.createdAt}
          likesCount={tweet?.likesCount}
          dislikesCount={tweet?.dislikesCount}
          tweetId={tweet?._id}
          username={tweet?.owner?.username}
          isLiked={tweet?.isLiked}
          isDisLiked={tweet?.isDisLiked}
        />
      ))}
    </div>
  );
}

export default AllTweets;
