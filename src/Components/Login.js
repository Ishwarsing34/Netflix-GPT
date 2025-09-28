import React, { useRef, useState } from "react";
import Header from "./Header";
import { checkValidData } from "../Utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../Utils/Firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../Utils/userSlice";
import { useSelector } from "react-redux";
import { useEffect } from "react";
const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  //  const [isSignedIn, setIsSignedIn] = useState(false);

  const dispatch = useDispatch();



  const [errorMsg, setErrorMsg] = useState(null);

  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);

  const navigate = useNavigate();

  const toggleSignIn = () => {
    setIsSignInForm(!isSignInForm);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    // console.log(name.current.value);
    // console.log(password.current.value);

    const msg = checkValidData(
      email.current.value,
      password.current.value,
      // isSignInForm ? name.current?.value : ""
      name.current?.value
    );
    // console.log(msg);
    setErrorMsg(msg);

    if (msg) return; // means here is error so dont go further return from here

    //sign in/up logic
    if (!isSignInForm) {
      //sign up logic
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
        name.current.value
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;

          updateProfile(user, {
            displayName: name.current.value,
            photoURL: "https://avatars.githubusercontent.com/u/179699917?v=4",
          })
            .then(() => {
              // Profile updated!
              // now navigare
              const { uid, email, displayName, photoURL } = auth.currentUser; // because our user is getting update here so it is not having the photourl and other things that's why we are using auth
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                })
              );
              navigate("/browse");
            })
            .catch((error) => {
              // An error occurred
              // ...

              setErrorMsg(error);
            });
          console.log(user);

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMsg(errorCode + "-" + errorMessage);
          // ..
        });
    } else {
      //sign in logic
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          // ...

          console.log(user);

          navigate("/browse");
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;

          setErrorMsg(errorCode + "-" + errorMessage);
        });
    }
   
   


  };


    const user = useSelector(store => store.user);

useEffect(() => {
  if (user) {
    navigate("/browse"); // prevent logged-in users from accessing login page
  }
}, [user, navigate]);

  return (
    <div className="relative w-full h-screen bg-black">
      {/* Background Image */}
      <img
        src="https://assets.nflxext.com/ffe/siteui/vlv3/c95abc7a-8124-4630-bb7a-3b160bdc6de3/web/IN-en-20250915-TRIFECTA-perspective_d3d87aa7-58ed-4c6b-98dc-231ed05ba675_small.jpg"
        alt="Background"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60"></div>

      {/* Header */}
      <Header />

      {/* Sign-in Form */}
      <form
        onSubmit={handleFormSubmit}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black bg-opacity-80 p-12 rounded-md w-96 flex flex-col"
      >
        <h2 className="text-3xl text-white font-bold mb-6">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h2>

        {!isSignInForm && (
          <input
            type="name"
            ref={name}
            placeholder="Name"
            className="p-3 mb-4 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        )}

        <input
          type="email"
          ref={email}
          placeholder="Email Address"
          className="p-3 mb-4 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
        />

        <input
          type="password"
          ref={password}
          placeholder="Password"
          className="p-3 mb-6 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
        />
        <p className="text-red-500 mb-3 text-lg font-bold">{errorMsg}</p>
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded transition"
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>

        <p className="text-white py-5 cursor-pointer" onClick={toggleSignIn}>
          {isSignInForm
            ? "New to NETFLIX? Sign Up Now"
            : "Already a Member? Sign In now"}
        </p>
      </form>
    </div>
  );
};

export default Login;
