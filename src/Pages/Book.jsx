import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import { Link } from "react-router-dom";
import { getAllBooks } from "../Services/AllApi";
import { toast } from "react-toastify";

const Book = () => {
  const [token, setToken] = useState(null);
  const [data, setData] = useState([]);
  const [allCategory, setAllCategory] = useState([]);
  const [searchkey, setSearchkey] = useState("");
  const [copyData, setCopyData] = useState([]);
  useEffect(() => {
    let tkn = localStorage.getItem("token");
    if (tkn) {
      setToken(tkn);
      getdata();
    }
  }, [searchkey]);

  const getdata = async () => {
    try {
      let apiResponse = await getAllBooks(searchkey);
      // console.log(apiResponse)
      if (apiResponse.status == 200) {
        setData(apiResponse.data);
        setCopyData(apiResponse.data);
        let categoryArray = apiResponse.data.map(
          (eachBook) => eachBook.category,
        );

        let dummyCat = [];

        categoryArray.forEach((eachCategory) => {
          if (!dummyCat.includes(eachCategory)) {
            dummyCat.push(eachCategory);
          }
        });
        setAllCategory(dummyCat);
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while getting data");
    }
  };

  const filterAccCat = (cat) => {
    setData(copyData.filter((eachBook) => eachBook.category == cat));
  };

  return (
    <div>
      <Header />
      {token ? (
        <>
          <h1 className="text-3xl text-center font-bold p-5">Collections</h1>
          <input
            onChange={(e) => setSearchkey(e.target.value)}
            type="text"
            placeholder="Search By Title"
            className="p-2 ml-155 mt-3 w-75 border-0.1"
          />
          <button className="bg-cyan-700 text-white px-4 py-2 rounded-r-md ">
            search
          </button>
          <div className="flex justify-around mt-5 ">
            <div>
              <h3 className="text-2xl  font-bold p-5">Filter</h3>
              {allCategory?.length > 0 && (
                <div>
                  <div onClick={getdata}>
                    <input name="cat" type="radio" id="all" />
                    <label htmlFor="all">All</label>
                    <br />
                  </div>
                  {allCategory?.map((eachCat, index) => (
                    <div onClick={() => filterAccCat(eachCat)}>
                      <input name="cat" type="radio" id={index} />
                      <label htmlFor={index}>{eachCat}</label>
                      <br />
                      
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <div>
          <h1 className="text-4xl text-amber-700 text-center">
            All Books can only be accessed for logged in users
          </h1>
          <div className="text-center m-5 p-3">
            <Link to={"/login"}>Click here to login</Link>
          </div>
          <div className="flex justify-center align-middle mb-4">
            <img
              src="https://miro.medium.com/1*Q9rG-O16IswIzCtCVYX4nA.gif"
              alt=""
            />
          </div>
        </div>
      )}
      {data.length > 0 ? (
        <div className="grid grid-cols-4 m-3">
          {data.map((eachBook, index) => (
            <div key={index} className=" w-55 border shadow-ms-2 p-3 m-3 ms-20">
              <div>
                <img src={eachBook?.imgURL} alt="" />
              </div>
              <div className="text-center">
                <h3>{eachBook?.title}</h3>
                <h3>{eachBook?.abstract}</h3>
                <h3>{eachBook?.price}</h3>
              </div>
              <Link to={`${eachBook._id}/viewBook`}>View Book</Link>
            </div>
          ))}
        </div>
      ) : (
        <h1>No data added</h1>
      )}
    </div>
  );
};

export default Book;
