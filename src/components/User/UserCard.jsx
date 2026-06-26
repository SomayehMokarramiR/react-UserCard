function UserCard({ name, imgProp }) {
  console.log("UserCard props:", { name, imgProp });
  return (
    <div>
      <img src={imgProp} alt={`${name} a avatar`} />
      <p>{name || "کاربر ناشناس"}</p>
    </div>
  );
}
export default UserCard;
