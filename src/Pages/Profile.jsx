import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import { addBook, getBookPurchase, getBookStatus, getUserDetails, updateUser } from "../Services/AllApi";
import { toast } from "react-toastify";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { BaseUrl } from "../Services/BaseURL";

const Profile = () => {
  const [showSellBook, setShowSellBook] = useState(true);
  const [showBookStatus, setshowBookStatus] = useState(false);
  const [showPurchase, setshowPurchase] = useState(false);
  const [preview, setPreview] = useState(
    "https://cdn-icons-png.flaticon.com/512/5676/5676033.png",
  );
  const [previewList, setPreviewList] = useState([]);

  const [openModal, setOpenModal] = useState(false);
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    noOfPages: 0,
    imgURL: "",
    price: 0,
    discountPrice: 0,
    abstract: "",
    publisher: "",
    language: "",
    ISBN: "",
    category: "",
    uploadedImages: [],
  });
  const [userDetails,setUserDetails]=useState({})
  const [currentPassword,setCurrentPassword]=useState("")
  const [currentPasswordInput,setCurrentPasswordInput]=useState("")
  const [booksStatus,setBooksStatus]  = useState([])
  const [bookPurchase,setBookPurchase] = useState([])


  useEffect(()=>{
    getUserData(),
    onBookStatus(),
    onBookPurchase()
  },[])

  const getUserData = async()=>{
    try {
      let apiResponse = await getUserDetails()
      if(apiResponse.status==200){
        setUserDetails(apiResponse.data)
        setCurrentPassword(apiResponse.data.password)


      }else{
        toast(apiResponse.response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error("something went wrong")
    }
  }

  const [proPicPreview,setProPicPreview] = useState("https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/User_icon_2.svg/960px-User_icon_2.svg.png")

const onEditClick = async()=>{
  try {
    if(currentPassword == currentPasswordInput){
      
      let reqBody = new FormData()
      for (let key in userDetails) {
        reqBody.append(key,userDetails[key])
      }
      let apiResponse = await updateUser(userDetails._id,reqBody)

      if(apiResponse.status == 200){
        toast.success("updated")
      }else{
        toast.error(apiResponse.response.data.message)
      }
    }else{
      toast("password mismatch")
    }
  } catch (error) {
    console.log(error)
      toast.error("something went wrong")
  }
}

  const onImageChange = (e) => {
    console.log(e.target.files[0]);

    setBookData({
      ...bookData,
      uploadedImages: [...bookData.uploadedImages, e.target.files[0]],
    });

    let urlPath = URL.createObjectURL(e.target.files[0]);
    console.log(urlPath);
    setPreview(urlPath);
    setPreviewList([...previewList, urlPath]);
  };

  const onSubmitClick = async () => {
    try {
      let reqBody = new FormData();

      for (let key in bookData) {
        if (key != "uploadedImages") {
          reqBody.append(key, bookData[key]);
        } else {
          bookData.uploadedImages.forEach((eachImage) => {
            reqBody.append("uploadedImages", eachImage);
          });
        }
      }

      let apiResponse = await addBook(reqBody);
      if (apiResponse.status == 201) {
        toast.success("Successfully added");
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onProPicChange=(e)=>{
    let urlPath = URL.createObjectURL(e.target.files[0]);
    setProPicPreview(urlPath)

    setUserDetails({...userDetails,proPic:e.target.files[0]})
    
  }

  const onBookStatus=async()=>{
    try {
      let apiResponse = await getBookStatus()
      if(apiResponse.status==200){
        setBooksStatus(apiResponse.data)
      }else{
         toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
       console.log(error);
    }
  }

  const onBookPurchase=async()=>{
    try {
      let apiResponse = await getBookPurchase()
      if(apiResponse){
        setBookPurchase(apiResponse.data)
      }else{
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <section>
      <Header />
      <div className="profilePicholder bg-gray-900 h-50"></div>
      <div className="profilePic rounded-full bg-white">
        <img
          className="rounded-full w-28"
          src={`${BaseUrl}/uploads/${userDetails.proPic}`}
          alt=""
        />
      </div>
      <div className="">
        <div className="pt-30 flex justify-between ps-35 pe-15 pb-5">
          <h1 className="text-4xl">{userDetails.userName}</h1>
          <button
            onClick={() => setOpenModal(true)}
            className="text-blue-600 p-3 border rounded-2xl cursor-pointer"
          >
            <FontAwesomeIcon icon={faPenToSquare} /> Edit
          </button>
        </div>
        <div className="text-justify ps-31 pe-15 pb-3">
          <p>
           {userDetails.bio}
          </p>
        </div>
      </div>
      <div>
        <div className="text-center p-5 ">
          <buton
            onClick={() => {
              setShowSellBook(true);
              setshowBookStatus(false);
              setshowPurchase(false);
            }}
            className="p-3 ms-2 text-blue-600 border cursor-pointer"
          >
            Sell Book
          </buton>
          <buton
            onClick={() => {
              setShowSellBook(false);
              setshowBookStatus(true);
              setshowPurchase(false);
     

            }}
            className="p-3 ms-2 text-blue-600 border cursor-pointer"
          >
            Book Status
          </buton>
          <buton
            onClick={() => {
              setShowSellBook(false);
              setshowBookStatus(false);
              setshowPurchase(true);
            }}
            className="p-3 ms-2 text-blue-600 border cursor-pointer"
          >
            Purchase history
          </buton>
        </div>
        {showSellBook && (
          <div>
            <div className="bg-gray-300 mx-6 ">
              <h1 className="text-2xl text-center py-3">Book Details</h1>
              <div className="flex justify-between gap-4">
                <div className="">
                  <input
                    onChange={(e) =>
                      setBookData({ ...bookData, title: e.target.value })
                    }
                    value={bookData.title}
                    className="bg-white py-2 w-md mx-4 my-2"
                    type="text"
                    placeholder="Title"
                  />
                  <input
                    onChange={(e) =>
                      setBookData({ ...bookData, author: e.target.value })
                    }
                    value={bookData.author}
                    className="bg-white py-2 w-md mx-4 my-2"
                    type="text"
                    placeholder="Author"
                  />
                  <input
                    onChange={(e) =>
                      setBookData({ ...bookData, noOfPages: e.target.value })
                    }
                    value={bookData.noOfPages}
                    className="bg-white py-2 w-md mx-4 my-2"
                    type="text"
                    placeholder="No of page"
                  />
                  <input
                    onChange={(e) =>
                      setBookData({ ...bookData, imgURL: e.target.value })
                    }
                    value={bookData.imgURL}
                    className="bg-white py-2 w-md mx-4 my-2"
                    type="text"
                    placeholder="Image url"
                  />
                  <input
                    onChange={(e) =>
                      setBookData({ ...bookData, price: e.target.value })
                    }
                    value={bookData.price}
                    className="bg-white py-2 w-md mx-4 my-2"
                    type="text"
                    placeholder="price"
                  />
                  <input
                    onChange={(e) =>
                      setBookData({
                        ...bookData,
                        discountPrice: e.target.value,
                      })
                    }
                    value={bookData.discountPrice}
                    className="bg-white py-2 w-md mx-4 my-2"
                    type="text"
                    placeholder="discount price"
                  />
                  <textarea
                    onChange={(e) =>
                      setBookData({ ...bookData, abstract: e.target.value })
                    }
                    value={bookData.abstract}
                    className="bg-white py-2 w-md mx-4 my-2"
                    rows={6}
                  >
                    Abstract
                  </textarea>
                </div>
                <div className="">
                  <input
                    onChange={(e) =>
                      setBookData({ ...bookData, publisher: e.target.value })
                    }
                    value={bookData.publisher}
                    className="bg-white py-2 w-60 mx-4 my-2"
                    type="text"
                    placeholder="Publisher"
                  />
                  <input
                    onChange={(e) =>
                      setBookData({ ...bookData, language: e.target.value })
                    }
                    value={bookData.language}
                    className="bg-white py-2 w-60 mx-4 my-2"
                    type="text"
                    placeholder="Language"
                  />
                  <input
                    onChange={(e) =>
                      setBookData({ ...bookData, ISBN: e.target.value })
                    }
                    value={bookData.ISBN}
                    className="bg-white py-2 w-60 mx-4 my-2"
                    type="text"
                    placeholder="ISBN"
                  />
                  <input
                    onChange={(e) =>
                      setBookData({ ...bookData, category: e.target.value })
                    }
                    value={bookData.category}
                    className="bg-white py-2 w-60 mx-4 my-2"
                    type="text"
                    placeholder="Category"
                  />
                  <label htmlFor="imgU">
                    <input
                      onChange={(e) => onImageChange(e)}
                      hidden
                      type="file"
                      name=""
                      id="imgU"
                    />
                    <img className="h-40 mt-4" src={preview} alt="" />
                  </label>
                  {previewList.length > 0 && (
                    <div className="flex">
                      {previewList.map((eachPreview) => (
                        <img src={eachPreview} alt="" className="w-10" />
                      ))}

                      {previewList.length < 3 && (
                        <label htmlFor="abc">
                          <input
                            onChange={(e) => onImageChange(e)}
                            type="file"
                            hidden
                            id="abc"
                          />
                          <img
                            className="w-25"
                            src="https://img.freepik.com/free-vector/plus-symbol-brush-stroke-typography-vector_53876-166821.jpg"
                            alt=""
                          />
                        </label>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <button className="bg-amber-700 text-white p-3">Reset</button>
              <button
                onClick={onSubmitClick}
                className="bg-violet-700 text-white p-3"
              >
                Submit
              </button>
            </div>
          </div>
        )}

        {showBookStatus && (<div>{booksStatus.length>0?<div className="grid grid-cols-3 m-3">
    {booksStatus.map((eachBook,index)=>(
      <div key={index} className=" w-55 border shadow-ms-2 p-3 m-3 ms-20 ">
              <div>
                <img src={eachBook.imgURL} alt="" />
              </div>
              <div className="text-center">
                <h3 className="font-bold">{eachBook.title}</h3> 
                <h3>{eachBook.abstract}</h3>
                <h3>{eachBook.price}</h3>
                {eachBook.buyerMail && <h3>Sold out</h3>}
              </div>
              
            </div>
    ))}
  </div>:<h4>
    no book 
  </h4>}</div>)}

        {showPurchase &&(<div>{bookPurchase.length>0?<div className="grid grid-cols-3 m-3">
    {bookPurchase.map((eachBook,index)=>(
      <div key={index} className=" w-55 border shadow-ms-2 p-3 m-3 ms-20 ">
              <div>
                <img src={eachBook.imgURL} alt="" />
              </div>
              <div className="text-center">
                <h3 className="font-bold">{eachBook.title}</h3> 
                <h3>{eachBook.abstract}</h3>
                <h3>{eachBook.price}</h3>
                
              </div>
              
            </div>
    ))}
  </div>:<h4>
    no book 
  </h4>}</div>)}
      </div>
      <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Edit</ModalHeader>
        <ModalBody>
          <div className="space-y-6">
            <div className="text-center p-3 ">
              <div className="flex justify-center">
                <label htmlFor="pro">
                  <img
                    className="w-50 rounded-full"
                    src={proPicPreview}
                    alt=""
                  />
                  <input onChange={(e)=>onProPicChange(e)} hidden type="file" name="" id="pro" />
                </label>
              </div>
              <input onChange={(e)=>setUserDetails({...userDetails,userName:e.target.value})} 
               value={userDetails?.userName}
               className="m-4" type="text" placeholder="Enter name"  />
              <br />
              <input onChange={(e)=>setCurrentPasswordInput(e.target.value)}
               className="m-4" type="password" placeholder="Current password" />
              <br />
              <input 
              onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})} 
                className="m-4"
                type="text"
                placeholder=" new password"
              />
              <br />
              <textarea
              value={userDetails?.bio}
              onChange={(e)=>setUserDetails({...userDetails,bio:e.target.value})}
                name=""
                id=""
                cols={65}
                placeholder="Enter bio"
              ></textarea>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button onClick={() => setOpenModal(false)}>Close</Button>
          <Button onClick={onEditClick}>Edit</Button>
        </ModalFooter>
      </Modal>
    </section>
    
  );
  
};

export default Profile;
