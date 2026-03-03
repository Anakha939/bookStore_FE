import React, { useEffect, useState } from "react";
import Header from "./Header";
import { useParams } from "react-router-dom";
import { getSingleBook, makepayment } from "../Services/AllApi";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { BaseUrl } from "../Services/BaseURL";
import { toast } from "react-toastify";
import { loadStripe } from "@stripe/stripe-js";

const VeiwSingleBook = () => {
  const [openModal, setOpenModal] = useState(false);
  // Returns an object of key/value-pairs of the dynamic params from the current URL that were matched by the routes
  const { id } = useParams();
  console.log(id);
  const [data, setData] = useState({});
  useEffect(() => {
    getData();
  }, []);
  const getData = async () => {
    try {
      let apiResponse = await getSingleBook(id);
      if (apiResponse.status == 200) {
        setData(apiResponse.data);
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onBuyClick = async () => {
    try {
      const stripe = await loadStripe(
        "pk_test_51T51qFPhMAgZxIXw58xJ4qpLskh7jYPn21mYT7LIPYxqrdRbEv537s6TOmAWsT0946OIUbcqzmMu1KtydP6Y90nU00d1LiimH2",
      );
      let apiResponse = await makepayment(data._id)
      if(apiResponse.status==200){
        let session = apiResponse.data
        // console.log(session)
        window.location.href = session.url
      }else{
        toast.error('payment failed')
        console.log(apiResponse)
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while doing payment");
    }
  };
  return (
    <>
      <Header />
      <>
        <div className="p-5">
          <div className="flex items-center  justify-evenly h-100 bg-gray-300">
            <div className="w-50 ">
              <img className="w-fit" src={data?.imgURL} alt="" />
            </div>
            <div>
              <h1 className="text-center text-4xl font-bold p-2">Title</h1>
              <div className="flex justify-center gap-10">
                <div>
                  <h1>Author:{data?.author}</h1>
                  <h1>Price:{data?.price}</h1>
                  <h1>Number of pages:{data?.noOfPages}</h1>
                  <h1>Language:{data?.language}</h1>
                </div>
                <div>
                  <h1>Publisher:{data?.publisher}</h1>
                  <h1>Discount Price:{data?.discountPrice}</h1>
                  <h1>ISBN:{data?.ISBN}</h1>
                  <h1>Category:{data?.category}</h1>
                </div>
              </div>
            </div>
            <div>
              <button
                onClick={() => setOpenModal(true)}
                className="p-3 bg-green-500 rounded-2xl "
              >
                More images
              </button>
              <div className="min-w-50 min-h-50">
                <h1 className="p-2">Abstract</h1>
              </div>
              <div className="flex justify-evenly gap-3">
                <button className="p-3 bg-blue-600  rounded-2xl">
                  Go back
                </button>
                <button onClick={onBuyClick} className="p-3 bg-blue-600  rounded-2xl">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
      <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Uploaded Images</ModalHeader>
        <ModalBody>
          <div className="space-y-6">
            {data?.uploadedImages?.map((eachImage) => (
              <>
                <img src={`${BaseUrl}/uploads/${eachImage}`} alt="" />
              </>
            ))}
          </div>
        </ModalBody>
        <ModalFooter>
          <Button onClick={() => setOpenModal(false)}>Close</Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default VeiwSingleBook;
