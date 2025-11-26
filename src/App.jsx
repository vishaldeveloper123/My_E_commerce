import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Container from "./Component/Container";
import { useState } from "react";



import ImgHome from "./Component/ImgHome";
import ImgDetails from "./Component/ImgDetails";
import GetData from "./Component/GetData";

import { productData } from "./Component/ProductData";

function App() {
  const [upLoadImage, setupLoadtImage] = useState(productData);

  const [ActivePage, setActivePage] = useState("Home");

  const [ShowGetData, setGetData] = useState([]);
   

  const ClickHome = () => {
    setActivePage("Home");
  };
  const ClickDetails = () => {
    setActivePage("ImgDetails");
  };

  const ClickGetData = () => {
    setActivePage("GetData");
  };

  const handleUploadData = (Image, ProName, ProDscrp, BtnSize, Price) => {
    const NewUpLoadDAta = [
      ...upLoadImage,
      {
        image: Image,
        name: ProName,
        descriptions: ProDscrp,
        size: BtnSize,
        price: Price,
      },
    ];

    setupLoadtImage(NewUpLoadDAta);
  };

//   const ShowGetData =[ {
    
//                   ShirtName : "dark" ,
//                   ShirtSize : 'xl',
//                   ShirtPrice : "999" , 
//                   CustName : "vishal",
//                   CustCont : "56454712515",
//                   CustAdd : "gorakhpur",
//   },
//    {
    
//                   ShirtName : "dark" ,
//                   ShirtSize : 'M',
//                   ShirtPrice : "999" , 
//                   CustName : "vishal",
//                   CustCont : "56454712515",
//                   CustAdd : "gorakhpur",
//   },
// ]

 const Access = (ShrName ,ShrPrc , ShrSize , Uname , Ucontact , Uaddress) => {
    // console.log("shirt of name "+ShrName)
    // console.log("shirt price  " + ShrPrc)
    // console.log("Shirt of size "+ ShrSize)
    // console.log("user name  "+Uname)
    // console.log("user Contact "+ Ucontact)
    // console.log("user Address "+ Uaddress)

     const newGetData =[
        ...ShowGetData , {
          ShirtName : ShrName,
           ShirtPrc : ShrPrc,
            ShirtSize :ShrSize,
             CustName : Uname,
              CustCont : Ucontact,
               CustAdd : Uaddress,
        }
     ]

    setGetData(newGetData)
 }


  return (
    <Container>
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
    </Container>
  );
}

export default App;
