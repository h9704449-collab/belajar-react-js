function ProfileImage({ avatar }) {
  return (
    <div className="profile-image-container">
        <img
            src={avatar}
            alt="Student Avatar"
            width="150"
            height="150"
            className="avatar-img"
        />
    </div>
  )
}

export default ProfileImage;

// function ProfileImage() {
//     return (
//         <dev className="profile-image-container">
//             <img 
//                 src="https://i.pinimg.com/736x/cd/f0/d3/cdf0d3a11f58a035112d29b5a164fb99.jpg" 
//                 alt="Student Avatar"
//                 width="150" 
//                 height="150"
//                 className="avatar-img"
//             />
//         </dev>
//     )
// }

// export default ProfileImage;