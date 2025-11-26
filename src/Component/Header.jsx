import { useContext, useState } from "react";
import ImgHome from "../Component/ImgHome";
import ImgDetails from "../Component/ImgDetails";
import GetData from "../Component/GetData";

import { ImageDetailsContext } from "../Store/ImageDetailsStore";

const Header = () => {
  const { handleUploadData, upLoadImage, Access, ShowGetData } =
    useContext(ImageDetailsContext);

  const [ActivePage, setActivePage] = useState("Home");

  const ClickHome = () => {
    setActivePage("Home");
  };
  const ClickOrderList = () => {
    setActivePage("OrderList");
  };

  const ClickUploadData = () => {
    setActivePage("UploadData");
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
                  onClick={ClickOrderList}
                  className={`nav-link px-2 text-secondary ${
                    ActivePage === "OrderList"
                      ? "text-warning fw-bold"
                      : "text-white"
                  }`}
                >
                  Order-list
                </button>
              </li>
               <li>
                <button
                  onClick={ClickUploadData}
                  className={`nav-link px-2 text-secondary ${
                    ActivePage === "UploadData"
                      ? "text-warning fw-bold"
                      : "text-white"
                  }`}
                >
                 Upload
                </button>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <div className="conatiner-fluid py-3">
        <div className="text-center">
          {(ActivePage === "Home" && (
            // <ImgHome UploadData={handleUploadData} />
            <ImgDetails showupLoadImageData={upLoadImage} GetAccess={Access} />
          )) ||
            (ActivePage === "OrderList" && (
              // <ImgDetails
              //   showupLoadImageData={upLoadImage}
              //   GetAccess={Access}
              // />
              <GetData Customer={ShowGetData} />
            )) ||
            (ActivePage === "UploadData" && (
              //  <GetData Customer={ShowGetData} />
              <ImgHome UploadData={handleUploadData} />
              
            ))}
        </div>
      </div>
    </div>
  );
};
export default Header;
