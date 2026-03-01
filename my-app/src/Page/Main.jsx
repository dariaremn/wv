import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import NotFound from "./Notfound";
import User from "./User";
import Contacts from "./Contacts";
import Profile from "./Profile";

function Main() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>{" "}
        <Link to="/about">About</Link>{" "}
        <Link to="/contacts">Contacts</Link>{" "}
        <Link to="/profile">Profile</Link>{" "}
        <Link to="/user/5">User 5</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/user/:id" element={<User />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default Main;