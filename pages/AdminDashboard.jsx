import React, { useEffect, useState } from "react";
import {
    Container,
    DeleteConfirmation,
    HeaderSection,
    Navbar,
    Spinner,
    StatsSection,
    VideoTable,
    EditVideo,
    UploadVideo,
} from "../components";
import { useDispatch, useSelector } from "react-redux";
import { getChannelStats, getChannelVideos } from "../store/Slices/dashboard.js";
import { deleteAVideo } from "../store/Slices/videoSlice";

function AdminDashboard() {
    const username = useSelector((state) => state.auth.userData?.username);
    const dashboard = useSelector((state) => state.dashboard.channelStats);
    

    
    
    // const videos = useSelector((state) => state.dashboard.channelVideos);
    const videos = useSelector((state) => state.video.videos.docs);
    
    const uploaded = useSelector((state) => state.video.uploaded);
    
    const deleted = useSelector((state) => state.video.deleted)
    const publishToggled = useSelector((state) => state.video.publishToggled);
    
    
    
    
    
    const loading = useSelector((state) => state.video.loading);

    const dispatch = useDispatch();
    
    const [videoDetails, setVideoDetails] = useState(null);

    const [popUp, setPopUp] = useState({
        uploadVideo: false,
        editVideo: false,
        deleteVideo: false,
    });

    const handleDeleteVideo = async () => {
        dispatch(deleteAVideo(videoDetails?._id));
        setPopUp((prev) => ({
            ...prev,
            deleteVideo: false,
        }));
    };

    useEffect(() => {
        dispatch(getChannelStats());
    }, [dispatch]);

    useEffect(() => {
        dispatch(getChannelVideos());
    }, [dispatch, uploaded, publishToggled, deleted]);


    
    

    useEffect(() => {
        window.scrollTo(0, 0);
    },[]);

   

    return (
        <>
            <Navbar />
            <Container>
                <div className=" w-full relative h-screen text-white space-y-5 z-10 py-4 px-1">
                    {/* uploadVideoPopup */}
                    {popUp.uploadVideo && (
                        <UploadVideo setUploadVideoPopup={setPopUp} />
                    )}

                    {/* editVideoPopup */}
                    {popUp.editVideo && (
                        <div className="w-full flex justify-center top-24 fixed z-20">
                            <EditVideo
                                setEditVideoPopup={setPopUp}
                                title={videoDetails?.title}
                                description={videoDetails?.description}
                                videoId={videoDetails?._id}
                            />
                        </div>
                    )}

                    {/* deleteVideoPopup */}
                    {popUp.deleteVideo && (
                        <div className="w-full fixed top-52 flex justify-center z-20">
                            <DeleteConfirmation
                                video={true}
                                onCancel={() =>
                                    setPopUp((prev) => ({
                                        ...prev,
                                        deleteVideo: !prev.deleteVideo,
                                    }))
                                }
                                onDelete={handleDeleteVideo}
                            />
                        </div>
                    )}

                    {loading && (
                        <div className="w-full fixed top-20 flex justify-center z-20">
                            <div className="w-52 border border-slate-600 bg-black flex gap-2 p-3">
                                <Spinner />
                                <span className="text-md font-bold">
                                    Please Wait...
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Dashboard Header */}
                    <HeaderSection
                        username={username}
                        setPopUp={setPopUp}
                    />

                    {/* channel stats section */}
                    <StatsSection dashboard={dashboard} />

                    {/* Table for managing channel videos */}
                    <VideoTable
                        videos={videos}
                        setPopUp={setPopUp}
                        setVideoDetails={setVideoDetails}
                    />
                </div>
            </Container>
        </>
    );
}

export default AdminDashboard;
