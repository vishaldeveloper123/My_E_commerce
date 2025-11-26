
import { useState } from "react";
import ByeProductCard from "./ByeProductCard";

const ImgDetails = ({ showupLoadImageData ,GetAccess}) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  
  // 🟢 When "BUY NOW" is clicked
  const handleBuyNow = (ImgData, index) => {
    setSelectedProduct(ImgData);
    setSelectedIndex(index);
  };

  // 🔴 When "Cancel" is clicked inside ByeProductCard
  const handleCancelBuy = () => {
    setSelectedProduct(null);
    setSelectedIndex(null);
  };

 

 


  return (
    <div
      className="container text-center bg-light text-start"
      style={{ marginTop: "75px" }}
    >
      <div className="text-start row">
        <div className="col">
          <h2>E-commerce</h2>
        </div>
      </div>

      <div className="row text-center row-cols-lg-4 row-cols-sm-2 row-cols-1 gx-4 gy-3">
        {showupLoadImageData.map((ImgData, index) => (
          <div key={index} className="col py">
            <div className="bg-white py-2 rounded-2 shadow-sm">
              <img
                src={ImgData.image}
                className="rounded-2 img-fluid"
                style={{ width: "200px", height: "265px", objectFit: "cover" }}
                alt={ImgData.name}
              />

              <div
                className="py-2 text-start mx-2"
                style={{ height: "130px", overflow: "hidden" }}
              >
                <h4 className="text-start">{ImgData.name}</h4>
                <p className="fs-6">{ImgData.descriptions}</p>
              </div>

              <div className="py-2 px-2">
                <div className="row align-items-center">
                  <div className="col text-start">
                    <h6 className="mb-0">
                      <b>Price:</b> ₹{ImgData.price}
                    </h6>
                  </div>
                  <div className="col text-end">
                    <button
                      type="button"
                      className="btn btn-warning"
                      onClick={() => handleBuyNow(ImgData, index)}
                    >
                      BUY NOW
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🟡 Show ByeProductCard when product is selected */}
      {selectedProduct && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex justify-content-center align-items-center"
          style={{ zIndex: 1050 }}
        >
          <ByeProductCard
            showUploadSizeData={selectedProduct}
            productIndex={selectedIndex}
            CancelByuPro={handleCancelBuy}
            sendGetData={GetAccess}

          />
        </div>
      )}
    </div>
  );
};

export default ImgDetails;





