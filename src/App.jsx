
import './App.css'
import UserCard from './components/User/UserCard'
import avatar from '/images/avatar.jpg'
import authour2 from "/images/authour-2.jpeg";
import authour3 from "/images/authour-3.jpeg";

function App() {


  return (
    <>
      <UserCard name="Ali" imgProp= "/images/authour-1.jpeg"/>
      <UserCard nameame="" imgProp={avatar} />
      <UserCard name="Sara" imgProp={authour2} />
      <UserCard name="" imgProp={avatar} />
      <UserCard name="Elahe" imgProp={authour3} />
    </>
  );
}

export default App
