import React, { useState, useEffect } from "react";
import "./App.css";
import ProfileCard from "./ProfileCard";
import { users } from "./data";


function App() {
  const [profiles, setProfiles] = useState(users);
  const [theme, setTheme] = useState("light");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const followed = profiles.filter(u => u.isFollowed).map(u => u.name);
    console.log("Currently Followed:", followed.length ? followed.join(", ") : "None");
  }, [profiles]);


  const toggleFollow = (id) => {
    setProfiles((prev) => 
      prev.map((user) =>
        user.id === id ? { ...user, isFollowed: !user.isFollowed } : user
      )
    );
  };


  const filteredProfiles = profiles.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <div className={`app ${theme}`}>
      <h1 className="heading">Dynamic Profile Card.</h1>
      <header>
        <input
          className="search-bar"
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />


        <button
          className="theme-btn"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? "Switch to Dark" : "Switch to Light"}
        </button>
      </header>


      <div className="cards-container">
        {filteredProfiles.map((user) => (
          <ProfileCard
            key={user.id}
            name={user.name}
            bio={user.bio}
            avatar={user.avatar}
            isFollowed={user.isFollowed}
            onToggleFollow={() => toggleFollow(user.id)}
          />
        ))}
      </div>
    </div>
  );
}
export default App;