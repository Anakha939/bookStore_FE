import React from "react";
import Header from "../Components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";

const Contact = () => {
  return (
    <div>
      <Header />
      <div>
        <h1 className="text-center text-2xl font-bold m-3">Contact</h1>
        <div className="text-center m-3">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio
          inventore placeat nemo voluptatem iure, iste asperiores quia amet
          sint, similique corrupti praesentium delectus nesciunt odit
          laudantium. Beatae repudiandae amet odit! Lorem ipsum dolor sit amet,
          consectetur adipisicing elit. Soluta, doloremque ullam itaque atque
          totam quasi molestias cumque ducimus fuga voluptate suscipit vel
          distinctio omnis voluptates obcaecati quidem quas iure? Facere?
        </div>
      </div>
      <div className="flex  justify-around  m-10">
        <span className="flex">
          <FontAwesomeIcon
            icon={faLocationDot}
            className="bg-gray-400  rounded-full object-cover p-3"
            size="2x"
          />
          <h6 className="ml-3">
            123 Main Street, Apt 4B, <br />
            Anytown, CA 91234
          </h6>
        </span>
        <span className="flex">
          <FontAwesomeIcon
            icon={faPhone}
            className="bg-gray-400  rounded-full object-cover p-3"
            size="2x"
          />
          <h6 className="mt-4 ml-3">+91 9874561230</h6>
        </span>
        <span className="flex">
          <FontAwesomeIcon
            icon={faEnvelope}
            className="bg-gray-400  rounded-full object-cover p-3 "
            size="2x"
          />
          <h6 className="mt-4 ml-3">Bookstore@gmail.com</h6>
        </span>
      </div>
      <div className="flex justify-center gap-20 mt-20">
        <div className="bg-gray-200 text-black w-120 h-110">
          <h1 className="text-center p-2">Send me message</h1>
          <div className=" mx-5 mt-3 ">
            <input
              type="text"
              placeholder="Name"
              className="bg-white w-100 rounded  p-2 "
            />{" "}
          </div>
          <div className=" mx-5 mt-3 w-75">
            <input
              type="text"
              placeholder="Email Id"
              className="bg-white  p-2  w-100 rounded"
            />{" "}
          </div>
          <div className=" mx-5 mt-3  w-75">
            <textarea
              name="Message"
              id=""
              placeholder="Message"
              className="bg-white  rounded w-100"
            ></textarea>
          </div>
          <button className="bg-black text-white mx-5 w-100 p-3">
            Send Me
          </button>
        </div>
        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126271.9118621797!2d76.8418787315378!3d8.499646838106303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bbb805bbcd47%3A0x15439fab5c5c81cb!2sThiruvananthapuram%2C%20Kerala!5e0!3m2!1sen!2sin!4v1769591514632!5m2!1sen!2sin"
            width="600"
            height="450"
            loading="lazy"
          ></iframe>
        </div>
      </div>
        
    </div>
  );
};

export default Contact;
