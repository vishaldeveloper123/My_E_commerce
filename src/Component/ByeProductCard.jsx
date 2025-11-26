import Style from "../Component/Responsive.module.css";

import { useRef, useState } from "react";

const ByeProductCard = ({
  showUploadSizeData,
  productIndex,
  CancelByuPro,
  sendGetData 
}) => {
  const [selectedSizes, setSelectedSizes] = useState({});
 

  // ✅ Only one size selectable at a time (toggle on/off)
  const handleSizeClick = (productIndex, size) => {
    setSelectedSizes((prev) => {
      const currentSize = prev[productIndex];
      return {
        ...prev,
        [productIndex]: currentSize === size ? null : size,
      };
    });
  };

  const UserName = useRef();
  const UserContact = useRef();
  const UserAddress = useRef();

  const Confirm = () => {
    // console.log(selectedSizes[productIndex] + " " + "product completed...");
          
    // ---------- VALIDATION ----------

    if(!UserName.current.value.trim()){
      alert("Please enter the your name!");
      return ;
    }

    if(!UserContact.current.value.trim()){
      alert("Please enter the Contact No!");
      return ;
    }

    if(!UserAddress.current.value.trim()){
      alert("Please enter the complete Address...");
      return ;
    }

    let ShrName = showUploadSizeData.name;
    let ShrSize = selectedSizes[productIndex];
    let ShrPrc = showUploadSizeData.price;

    let Uname = UserName.current.value;
    let Ucontact = UserContact.current.value;
    let Uaddress = UserAddress.current.value;

    UserName.current.value = "";
    UserContact.current.value = "";
    UserAddress.current.value = "";

   
    sendGetData(ShrName, ShrSize, ShrPrc, Uname, Ucontact, Uaddress);

  };

  return (
    <div
      className={`container .bye-card-container bg-light rounded-3 shadow-lg py-5 my-5 ${Style.byeCardContainer}`}
    >
      <div className="row row-cols-lg-2 row-cols-1 align-items-center">
        {/* Product Image */}
        <div className="col text-center">
          <img
            className="img-fluid"
            src={showUploadSizeData.image}
            alt={showUploadSizeData.name}
            style={{
              width: "230px",
              height: "284px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />
        </div>

        {/* Product Details */}
        <div className="col text-start px-4">
          <h4 className="fw-bold">{showUploadSizeData.name}</h4>
          <p className="fs-6 fs-sm-6 custom-sm-text">
            {showUploadSizeData.descriptions}
          </p>
          <h5 className="text-dark mb-2">₹ {showUploadSizeData.price}</h5>

          {/* 🔹 Size Selection Section */}
          {showUploadSizeData.size && showUploadSizeData.size.length > 0 && (
            <>
              <h6 className="fw-bold">Select Size:</h6>
              <div className="row text-center row-cols-6 gx-2 m-2">
                {showUploadSizeData.size.map((size, sIndex) => (
                  <div key={sIndex} className="col text-center px-2">
                    <button
                      type="button"
                      onClick={() => handleSizeClick(productIndex, size)}
                      className={`btn ${
                        selectedSizes[productIndex] === size
                          ? "btn-success"
                          : "btn-primary"
                      }`}
                      style={{
                        width: "40px",
                        height: "34px",
                        borderRadius: "15px",
                        fontSize: "12px",
                      }}
                    >
                      {size}
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* 🔹 Buyer Details */}
          <div className="col">
            <div className="row">
              <div className="col">
                <input
                  type="text"
                  placeholder="Name"
                  autoComplete="Name"
                  className="form-control"
                  ref={UserName}
                />
              </div>
              <div className="col">
                <input
                  type="text"
                  placeholder="Contact"
                  autoComplete="Contact"
                  className="form-control"
                  ref={UserContact}
                />
              </div>
            </div>

            <input
              type="text"
              className="form-control my-2"
              placeholder="Address"
              autocomplete="Address"
              ref={UserAddress}
            />
          </div>

          {/* 🔹 Buttons */}
          <div className="mt-2 text-center">
            <button
              type="button"
              className="btn btn-danger mx-2"
              onClick={CancelByuPro}
            >
              Cancel
            </button>
            <button
              className="btn btn-success mx-2"
              // disabled={selectedSizes[productIndex]}
              onClick={() => Confirm(selectedSizes[productIndex])}
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ByeProductCard;
