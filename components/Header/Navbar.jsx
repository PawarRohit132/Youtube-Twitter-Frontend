import React, { useState } from "react";
import { Search, Button, SearchForSmallScreen } from "../index.js";
import { Link } from "react-router-dom";
import {
  IoCloseCircleOutline,
  BiLike,
  CiSearch,
  HiOutlineVideoCamera,
  SlMenu,
} from "../icons.js";
import { useSelector, useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { IoMdLogOut} from "react-icons/io";
import { userLogout } from "../../store/Slices/authSlice.js";
import logo from "../../assests/logo.png";

function Navbar() {
  const [toggleMenu, setToggleMenu] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const authStatus = useSelector((state) => state.auth.status);
  const username = useSelector((state) => state.auth?.userData?.username);
  const profileImg = useSelector((state) => state.auth.userData?.avatar);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = async () => {
    await dispatch(userLogout());
    navigate("/");
  };

  const sidePanelItems = [
    {
      icon: <BiLike size={25} />,
      title: "Liked Videos",
      url: "/liked-videos",
    },
    {
      icon: <HiOutlineVideoCamera size={25} />,
      title: "My Content",
      url: `/channel/${username}`,
    },
  ];

  return (
    <>
      <nav className="w-full flex justify-between items-center px-4 py-3 
bg-[#0f0f0f] border-b border-gray-800 sticky top-0 z-50">

  {/* Logo */}
  <div
    className="flex items-center gap-2 cursor-pointer"
    onClick={() => navigate("/")}
  >
    <img src={logo} alt="logo" className="h-9 object-contain" />
  </div>

  {/* Search (desktop) */}
  <div className="hidden sm:flex w-full max-w-md mx-6">
    <Search />
  </div>

  {/* Right Section */}
  <div className="flex items-center gap-3">

    {/* Mobile Search */}
    <div className="sm:hidden text-gray-300">
      <CiSearch
        size={22}
        onClick={() => setOpenSearch((prev) => !prev)}
        className="cursor-pointer hover:text-white transition-colors"
      />
      {openSearch && (
        <SearchForSmallScreen
          open={openSearch}
          setOpenSearch={setOpenSearch}
        />
      )}
    </div>

    {/* Auth Section */}
    {authStatus ? (
      <div className="cursor-pointer">
        <img
          src={profileImg}
          alt="profile"
          className="w-9 h-9 rounded-full object-cover border border-gray-700 hover:border-gray-500 transition"
        />
      </div>
    ) : (
      <div className="hidden sm:flex items-center gap-2">
        <Link to="/login">
          <Button className="px-4 py-1.5 text-sm border border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white transition rounded-md">
            Login
          </Button>
        </Link>
        <Link to="/signup">
          <Button className="px-4 py-1.5 text-sm bg-white text-black hover:bg-gray-200 transition rounded-md">
            Sign up
          </Button>
        </Link>
      </div>
    )}

    {/* Hamburger */}
    <div className="sm:hidden text-gray-300">
      <SlMenu
        size={22}
        onClick={() => setToggleMenu((prev) => !prev)}
        className="cursor-pointer hover:text-white transition-colors"
      />
    </div>
  </div>

  {/* Mobile Sidebar */}
  {toggleMenu && (
    <div className="fixed right-0 top-0 h-screen w-[75%] 
    bg-[#0f0f0f] border-l border-gray-800 text-white flex flex-col">

      {/* Header */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-gray-800">
        <logo />
        <IoCloseCircleOutline
          size={28}
          onClick={() => setToggleMenu((prev) => !prev)}
          className="cursor-pointer text-gray-400 hover:text-white transition"
        />
      </div>

      {/* Menu */}
      <div className="flex flex-col gap-1 p-3">
        {sidePanelItems.map((item) => (
          <NavLink
            to={item.url}
            key={item.title}
            onClick={() => setToggleMenu((prev) => !prev)}
            className={({ isActive }) =>
              `flex items-center gap-4 px-3 py-2 rounded-md text-sm transition ${
                isActive
                  ? "bg-gray-800 text-white"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`
            }
          >
            {item.icon}
            {item.title}
          </NavLink>
        ))}
      </div>

      {/* Bottom */}
      <div className="mt-auto p-3 border-t border-gray-800">
        {!authStatus ? (
          <div className="flex flex-col gap-2">
            <Link to="/login">
              <Button className="w-full border border-gray-700 text-gray-300 hover:bg-gray-800 rounded-md py-2">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="w-full bg-white text-black hover:bg-gray-200 rounded-md py-2">
                Sign up
              </Button>
            </Link>
          </div>
        ) : (
          <div
            onClick={() => logout()}
            className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer text-gray-400 hover:bg-red-500 hover:text-white transition"
          >
            <IoMdLogOut size={20} />
            Logout
          </div>
        )}
      </div>
    </div>
  )}
</nav>
    </>
  );
}

export default Navbar;
