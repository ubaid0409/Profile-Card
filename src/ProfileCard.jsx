import React from "react";

const ProfileCard = ({ name, bio, avatar, isFollowed, onToggleFollow }) => {
  // Button class based on follow/unfollow state
  const btnClass = `follow-btn ${isFollowed ? "unfollow" : "follow"}`;

  return (
    <div className="card">
      <img src={avatar} alt={name} />
      <h3>{name}</h3>
      <p>{bio}</p>

      <button className={btnClass} onClick={onToggleFollow}>
        {isFollowed ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
};

export default ProfileCard;
