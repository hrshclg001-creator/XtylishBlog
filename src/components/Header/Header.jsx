import React from "react";
import Container from "../container/Container";
import LogoutBtn from "./LogoutBtn";
import Logo from "../Logo";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
function Header() {
  const authStatus = useSelector((state) => {
    return state.auth.status;
  });
  const navigate = useNavigate();

  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    // {
    //   name: "Logout",
    //   slug: "/",
    //   active: true,
    // },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
    },
  ];

  return (
    <header className="sticky top-4 z-50 mx-4 my-2 py-3 bg-white/30 dark:bg-black/20 backdrop-blur-md border border-white/20 shadow-lg rounded-2xl">
      <Container>
        <nav className="flex ">
          <div className="mr-4">
            <Link to="/">
              <Logo width="100px" />
            </Link>
          </div>
          <ul className="flex ml-auto">
            {navItems.map((item) => {
              return item.active ? (
                <li key={item.name}>
                  <button
                    className="inline-block px-6 py-2 bg-white/10 dark:bg-black/10 border border-white/10 rounded-full transition-all duration-300 hover:bg-white/40 dark:hover:bg-black/40 hover:scale-105 text-white font-medium"
                    onClick={() => navigate(item.slug)}
                  >
                    {item.name}
                  </button>
                </li>
              ) : null;
            })}
            {authStatus && (
              <li>
                {/* <button
                  className="inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
                  onClick={() => navigate("/signup")}
                >
                  Logout
                </button> */}
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;
