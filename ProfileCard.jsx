import React from 'react';
function ProfileCard({ name, age, occupation, profileImage }) {
  return (
    <div className="profile-card">
      <img src={profileImage} alt={`${name}'s profile`} className="profile-image" />
      <h2 className="profile-name">Name: {name}</h2>
      <p className="profile-age">Age: {age}</p>
      <p className="profile-occupation">Occupation:{occupation}</p>
    </div>
  );
}

export default ProfileCard;
