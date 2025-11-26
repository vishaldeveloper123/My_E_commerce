import { useContext, useState } from "react";
import ImgHome from "../Component/ImgHome";
import ImgDetails from "../Component/ImgDetails";
import GetData from "../Component/GetData";

import { ImageDetailsContext } from "../Store/ImageDetailsStore";



const Header = () =>{

  const  {handleUploadData,upLoadImage,Access,ShowGetData} = useContext(ImageDetailsContext);
   

   const [ActivePage, setActivePage] = useState("Home");
   
   const ClickHome = () => {
    setActivePage("Home");
  };
  const ClickDetails = () => {
    setActivePage("ImgDetails");
  };

  const ClickGetData = () => {
    setActivePage("GetData");
  };

 return (
  
   <div>
     <header className="p-3 bg-dark text-white fixed-top ">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start">
            <ul className="nav col-12 col-lg-auto me-lg-auto mb-2 justify-content-center mb-md-0">
              <li>
                <button
                  onClick={ClickHome}
                  className={`nav-link px-2 text-secondary ${
                    ActivePage === "Home"
                      ? "text-warning fw-bold"
                      : "text-white"
                  }`}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={ClickDetails}
                  className={`nav-link px-2 text-secondary ${
                    ActivePage === "ImgDetails"
                      ? "text-warning fw-bold"
                      : "text-white"
                  }`}
                >
                  Details
                </button>
              </li>

              <li>
                <button
                  onClick={ClickGetData}
                  className={`nav-link px-2 text-secondary ${
                    ActivePage === "GetData"
                      ? "text-warning fw-bold"
                      : "text-white"
                  }`}
                >
                  Get-Data
                </button>
              </li>
            </ul>
          </div>
        </div>
      </header>
      
    

      <div className="conatiner-fluid py-3">
        <div className="text-center">
          {(ActivePage === "Home" && (
            <ImgHome UploadData={handleUploadData} />
          )) ||
            (ActivePage === "ImgDetails" && (
              <ImgDetails
                showupLoadImageData={upLoadImage}
                GetAccess={Access}
              />
            )) ||
            (ActivePage === "GetData" && <GetData Customer={ShowGetData} />)}
        </div>
      </div>
   </div>

 )

}
export default Header ;