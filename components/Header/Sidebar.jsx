import React from "react";
import {
  BiHistory,
  BiLike,
  CiSettings,
  HiOutlineVideoCamera,
  IoFolderOutline,
  RiHome6Line,
  TbUserCheck,
} from "../icons";
// import { FaTwitter } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { IoMdLogOut } from "react-icons/io";
import { userLogout } from "../../store/Slices/authSlice";

function Sidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const username = useSelector((state) => state.auth?.userData?.username);

  const sidebarTopItems = [
    {
      icon: <RiHome6Line size={25} />,
      title: "Home",
      url: "/",
    },
    {
      icon: <BiLike size={25} />,
      title: "Liked Videos",
      url: "/liked-videos",
    },
    {
      icon: <BiHistory size={25} />,
      title: "History",
      url: "/history",
    },
    {
      icon: <TbUserCheck size={25} />,
      title: "Tweets",
      url: "/allTweets",
    },
    {
      icon: <HiOutlineVideoCamera size={25} />,
      title: "My Content",
      url: `/channel/${username}`,
    },
    {
      icon: <IoFolderOutline size={25} />,
      title: "Collections",
      url: "/collections",
    },
    {
      icon: <TbUserCheck size={25} />,
      title: "Subscriptions",
      url: "/subscriptions",
    },
  ];

  const bottomBarItems = [
    {
      icon: <RiHome6Line size={25} />,
      title: "Home",
      url: "/",
    },
    {
      icon: <BiHistory size={25} />,
      title: "History",
      url: "/history",
    },
    {
      icon: <IoFolderOutline size={25} />,
      title: "Collections",
      url: "/collections",
    },
    {
      icon: <TbUserCheck size={25} />,
      title: "Subscriptions",
      url: "/subscriptions",
    },
  ];

  const logout = async () => {
    await dispatch(userLogout());
    navigate("/");
  };

  return (
    <>
      <div className="sm:block hidden">
        <div className="text-white lg:w-56 md:w-44 w-16 h-screen flex flex-col justify-between bg-black border-r border-gray-800 px-2 py-4">
          {/* Top Items */}
          <div className="flex flex-col gap-1 mt-4">
            {sidebarTopItems.map((item) => (
              <NavLink
                to={item.url}
                key={item.title}
                className={({ isActive }) =>
                  `group flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 transform ${
                    isActive
                      ? "bg-purple-700 text-white scale-[1.02]"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white hover:scale-105"
                  }`
                }
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm font-medium hidden md:block">
                  {item.title}
                </span>
              </NavLink>
            ))}
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col gap-2 mb-6">
            {username && (
              <div
                onClick={() => logout()}
                className="group flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-gray-300 hover:bg-red-600 hover:text-white transition-all duration-200"
              >
                <IoMdLogOut size={22} />
                <span className="text-sm font-medium hidden md:block">
                  Logout
                </span>
              </div>
            )}

            <div className="group flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-gray-300 hover:bg-gray-800 hover:text-white transition-all duration-200">
              <CiSettings size={22} />
              <span className="text-sm font-medium hidden md:block">
                Settings
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Bar */}
      <div className="sm:hidden fixed bottom-0 w-full h-14 bg-black border-t border-gray-800 flex justify-around items-center text-gray-400 z-50">
        {bottomBarItems.map((item) => (
          <NavLink
            to={item.url}
            key={item.title}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center text-xs transition-all ${
                isActive ? "text-purple-700" : "text-white"
              }`
            }
          >
            <div className="text-xl">{item.icon}</div>
            <span>{item.title}</span>
          </NavLink>
        ))}
      </div>
    </>
  );
}

export default Sidebar;
