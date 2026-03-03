import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import "./Home.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { getLimitedBooks } from "../Services/AllApi";
import { toast } from "react-toastify";

const Home = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      let apiResponse = await getLimitedBooks();
      if (apiResponse.status == 200) {
        setData(apiResponse.data);
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Header />
      <div id="homeBg">
        <div className="flex justify-center align-middle">
          <div className="text-white text-center  mt-25">
            <h2 className="font-semibold  text-5xl ">Wonderful Gifts</h2>
            <h6>Give your family and firends a book</h6>
          </div>
        </div>
        <div className=" flex justify-center align-middle mt-9">
          <input
            className="bg-white h-9 w-85 border rounded-full border-white"
            type="text"
            placeholder="Search Books"
          />
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </div>
      </div>
      <section>
        <div className="text-center">
          <h3>NEW ARRIVALS</h3>
          <h1 className=" text-2xl">Explore Our Latest Collections</h1>
        </div>
        <div className="ms-19 mt-2">
            {data?.length > 0 && (
          <div className="grid grid-cols-4 ">
            {data?.map((eachBook) => (
              <div className=" w-55 border shadow-ms-2 p-3">
                <div>
                  <img
                    src={eachBook?.imgURL}
                    alt=""
                  />
                </div>
                <div className="text-center">
                  <h3>{eachBook?.title}</h3>
                  <h3>{eachBook?.abstract}</h3>
                  <h3>{eachBook?.price}</h3>
                </div>
              </div>
            ))}
          </div>
        )}
        </div>
        

        <div className="text-center mt-2.5">
          <button className="bg-blue-800 text-white p-2.5">Explore More</button>
        </div>
      </section>
      <section>
        <div className="flex justify-evenly m-20 gap-10">
          <div>
            <div className="text-center ">
              <h3>FEATURED AUTHORS</h3>
              <h1 className="font-bold text-2xl ">
                Captivates with every word
              </h1>
            </div>

            <p className="text-justify mt-5 ml-20">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
              fuga nostrum illum distinctio eum quidem recusandae soluta aliquam
              laboriosam odit quas, nam molestias fugiat culpa rem nulla iste?
              Modi, molestias. Lorem ipsum dolor sit amet, consectetur
              adipisicing elit. Sunt earum possimus accusantium necessitatibus
              id neque soluta quibusdam explicabo laborum? Deserunt vel quia
              voluptates dicta incidunt illo fuga pariatur sequi error. <br />
              <br /> Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Nesciunt fuga nostrum illum distinctio eum quidem recusandae
              soluta aliquam laboriosam odit quas, nam molestias fugiat culpa
              rem nulla iste? Modi, molestias. Lorem ipsum dolor sit amet,
              consectetur adipisicing elit. Sunt earum possimus accusantium
              necessitatibus id neque soluta quibusdam explicabo laborum?
              Deserunt vel quia voluptates dicta incidunt illo fuga pariatur
              sequi error.
            </p>
          </div>

          <div className="mr-15 ">
            <img
              width={1900}
              src="https://thumbs.dreamstime.com/b/portrait-male-african-american-professional-possibly-business-executive-corporate-ceo-finance-attorney-lawyer-sales-stylish-155546880.jpg"
              alt=""
            />
          </div>
        </div>
      </section>
      <section>
        <div className="text-center">
          <h4>TESTIMONIALS</h4>
          <h2 className="font-bold text-2xl">See What Others Are Saying</h2>
          <img
            className="w-39 h-39 rounded-full object-cover ml-170"
            src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
            alt=""
          />
          <h6>Treesa Joseph</h6>
        </div>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Labore
          perspiciatis porro eveniet. Optio necessitatibus provident autem, quam
          qui, dicta molestiae quis quia deleniti aliquam magnam temporibus
          mollitia ex repellendus! Dicta. Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Consequuntur, deserunt optio eum dolorum iure
          consectetur quia facilis porro modi placeat ea quis explicabo maxime
          voluptatum unde animi nemo aperiam quos!
        </p>
      </section>
    </>
  );
};

export default Home;
