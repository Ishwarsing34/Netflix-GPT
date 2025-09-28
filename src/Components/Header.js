import { useNavigate } from "react-router-dom";
import { auth } from "../Utils/Firebase";
import { signOut } from "firebase/auth";
import { useSelector } from "react-redux";

const Header = () => {

 

  const navigate = useNavigate()


  const user = useSelector(store=>store.user)


  const handlesignout = () => {
    signOut(auth)
      .then(() => {
        // Sign-out successful.
        // setIsSignedIn(false)
        navigate("/");
       

      })
      .catch((error) => {
        // An error happened.
        navigate("/error")
      });
  };
  return (
    <header className="absolute top-0 left-0 w-full flex justify-between items-center px-8 py-4 z-50 bg-gradient-to-b from-black/80 to-transparent">
      {/* Logo */}
      <img
        src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-08-26/consent/87b6a5c0-0104-4e96-a291-092c11350111/0198e689-25fa-7d64-bb49-0f7e75f898d2/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
        alt="Netflix Logo"
        className="w-36"
      />

      {/* Profile + Sign Out */}
      {
        user && (
          <div className="flex items-center gap-4">
        <img
          alt="user"
          src={user?.photoURL}
          className="w-10 h-10 rounded-full object-cover border-2 border-white"
        />
        <button
          className="text-white bg-red-600 px-4 py-2 rounded font-semibold hover:bg-red-700 transition duration-300"
          onClick={handlesignout}
        >
          Sign Out
        </button>
      </div>
        )
      }
    </header>
  );
};

export default Header;
