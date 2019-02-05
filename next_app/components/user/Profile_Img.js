const Profile_Img = props => {
  const img = props.img;
  if (img) {
    return (
      <div>
        <img
          src={`/user_profile_imgs/${img}`}
          className="img-fluid"
        />
      </div>
    );
  } else {
    return (
      <div style={{position:'relative'}}>
        <span className="absolute top left zIndex1 white_transparent_background">
          <strong>Add a Profile pic</strong>
        </span>
        <img src="/img/profile-placeholder.jpg" className="img-fluid" />
      </div>
    );
  }
};

export default Profile_Img;
