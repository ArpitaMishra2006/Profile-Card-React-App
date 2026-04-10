function ProfileCard(props){
    return(
        <div className="profile" style={{ color: "green", border: "2px solid black" }}>
            <img
            src={props.image}
            alt="profile"
            className="profile-img"
            />
            <p className="name">Name: {props.Name}</p>
            <p className="info">Age: {props.Age}</p>
            <p className="info">Course: {props.Course}</p>
            <p className="info">College: {props.College}</p>
        </div>
    );
}
export default ProfileCard;