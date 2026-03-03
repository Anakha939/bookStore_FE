import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useState } from "react";
import { faPerson } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import { googleLogin, loginUser, registerUser } from "../Services/AllApi";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";
import { AuthContext } from "../Context/AuthContext";



const Auth = ({ isFromRegister }) => {
  const {token,saveToken}=useContext(AuthContext)
  //Returns a function that lets you navigate programmatically in the browser in response to user interactions or effects.
  const navigate = useNavigate()
  const [userData, setUserData] = useState({
    userName: "",
    password: "",
    email: "",
  });

  const onRegisterClick = async () => {
    try {
      if (
        userData.userName == "" ||
        userData.password == "" ||
        userData.email == ""
      ) {
        toast.warning("please fill the form");
      } else {
        let apiResponse = await registerUser(userData);
        if (apiResponse.status == 201) {
          toast.success("successfully registered");
          navigate('/login')
        } else {
          toast.error(apiResponse.response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onLoginClick = async () => {
    try {
      if (userData.password == "" || userData.email == "") {
        toast.warning("pls fill form");
      } else {
        let apiResponse = await loginUser(userData);
        console.log(apiResponse);
        if (apiResponse.status == 200) {
          let token = apiResponse.data.token;
          //localStorage.setItem("token", token);
          saveToken(token)
          toast.success("successfully logged in");

          if(apiResponse.data.isAdmin == true){
            navigate('/admin')
          }else{
            navigate('/')
          }
          
        } else {
          toast.error(apiResponse.response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const decodeToken = async(googleToken) => {
    console.log(googleToken);
    const decoded = jwtDecode(googleToken);
    console.log(decoded);

    let userName = decoded.name
    let email = decoded.email
    let proPic = decoded.picture

    let payload = {userName,email,proPic}

    let apiResponse = await googleLogin(payload)

    if(apiResponse.status == 200){
      let token = apiResponse.data.token
      //localStorage.setItem('token',token)
      saveToken(token)
      toast.success("successfully logged in");

      navigate('/')
    }else{
      toast.error(apiResponse.response.data.message)
    }
  };

  return (
    <>
      <div id="loginBG" className="flex justify-center items-center">
        <div>
          <h1 className="text-2xl text-center  text-white font-bold ">
            BOOK STORE
          </h1>
          <div id="box2" className="bg-gray-800 ">
            <FontAwesomeIcon
              icon={faPerson}
              className="text-white ml-50 mt-5"
              size="3x"
            />
            {isFromRegister ? (
              <h4 className="text-xl text-center text-white font-bold mt-3">
                Register
              </h4>
            ) : (
              <h4 className="text-xl text-center text-white font-bold mt-3">
                Login
              </h4>
            )}
            {isFromRegister && (
              <input
                onChange={(e) =>
                  setUserData({ ...userData, userName: e.target.value })
                }
                type="text"
                className="bg-white mt-5 p-2 rounded ml-18 w-75"
                placeholder="Enter User name"
                value={userData.userName}
              />
            )}
            <input
              type="text"
              onChange={(e) =>
                setUserData({ ...userData, email: e.target.value })
              }
              className="bg-white mt-5 p-2 rounded ml-18 w-75"
              placeholder="Enter Email"
              value={userData.email}
            />
            <input
              type="password"
              onChange={(e) =>
                setUserData({ ...userData, password: e.target.value })
              }
              value={userData.password}
              className="bg-white mt-5 p-2 rounded ml-18 w-75"
              placeholder="Password"
            />
            {isFromRegister ? (
              <button
                onClick={onRegisterClick}
                className="bg-green-700 w-75 mt-5 ml-18 p-2 text-white rounded"
              >
                Register
              </button>
            ) : (
              <button
                onClick={onLoginClick}
                className="bg-green-700 w-75 mt-5 ml-18 p-2 text-white rounded"
              >
                Login
              </button>
            )}
            <h6 className="text-white text-center">
              ------------or-------------
            </h6>
            <GoogleLogin
              onSuccess={(credentialResponse) => {
                decodeToken(credentialResponse.credential);
              }}
              onError={() => {
                console.log("Login Failed");
              }}
            />
            ;
            {isFromRegister ? (
              <Link to="/login" className="text-white ml-28 mt-2">
                Are you a New User ? Login
              </Link>
            ) : (
              <Link to="/register" className="text-white ml-28 mt-2">
                Are you a New User ? Register
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Auth;
