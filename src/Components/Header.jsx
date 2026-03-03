import React, { useContext, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons/faUser";
import { Link } from "react-router-dom";
import { Dropdown, DropdownItem } from "flowbite-react";
import { AuthContext } from "../Context/AuthContext";

const Header = () => {
  const {token,removeToken} = useContext(AuthContext)
  // const [token,setToken] = useState('')
  // useEffect(()=>{
  //   setToken(localStorage.getItem('token'))
  // },[])
  return (
    <div>
      <div className="flex justify-between items-center">
        <img
          className="w-25"
          src="https://i.pinimg.com/474x/18/18/88/18188820e5da19a3908aeb18af5246b5.jpg"
          alt=""
        />
        <h1 className="text-3xl">Book Store</h1>
        <div className="me-3 flex gap-3 items-center" >
          <FontAwesomeIcon icon={faInstagram} />
          <FontAwesomeIcon icon={faXTwitter} />
          <FontAwesomeIcon icon={faFacebook} />
          {token ? <Dropdown className=" text-black px-3" label={<>
            <img className="w-9 rounded-full" src="https://phlebotomycareertraining.com/wp-content/uploads/2023/11/default-avatar-photo-placeholder-icon-grey-vector-38519922-e1699300466746.jpg" alt="" />
            </>} dismissOnClick={false}>
      <DropdownItem><Link to={'/profile'}>Profile</Link></DropdownItem>
      <DropdownItem ><button onClick={removeToken}>Log out</button></DropdownItem>
    </Dropdown> :<button className="border ms-3 p-2 rounded-full hover:bg-black hover:text-white cursor-pointer ">
            <FontAwesomeIcon icon={faUser} />
            <Link to="/login">LOGIN</Link>
          </button>}
          
          
        </div>
        
      </div>
      <div className="bg-black text-white p-3">
          <ul className="flex justify-center gap-10 font-bold">
            <li>
              <Link to={"/"}>Home</Link>
            </li>
            <li>
              <Link to={"/book"}>Books</Link>
            </li>
            <li>
              <Link to={"/contact"}>Contact</Link>
            </li>
          </ul>
        </div>
    </div>
  );
};

export default Header;
