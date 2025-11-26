

// import { useState } from "react";
// import ByeProductCard from "./ByeProductCard";


// const ImgDetails = ({ showupLoadImageData ,CalByebtn  }) => {
  

//   const [selectedSizes, setSelectedSizes] = useState({});
//   // console.log("data" + showupLoadImageData.image)
//     const handleSizeClick = (productIndex, size) => {
//     setSelectedSizes((prev) => {
//       const currentSizes = prev[productIndex] || [];
//       if (currentSizes.includes(size)) {
//         // remove if already selected
//         return {
//           ...prev,
//           [productIndex]: currentSizes.filter((s) => s !== size),
//         };
//       } else {
//         // add new size
//         return {
//           ...prev,
//           [productIndex]: [...currentSizes, size],
//         };
//       }
//     });
//   };

//   // const CalByebtn = () =>{
//   //   console.log("hello")
//   //   setBye("Bye")
//   // }
  

//   return (
//     <div
//       className="container text-center bg-light text-start "
//       style={{ marginTop: "75px" }}
//     >
//       <div className="text-start  row   ">
//         <div className="col">
//           <h2>E-commerce</h2>
//         </div>
//       </div>

//       <div className="row text-center row-cols-lg-4 row-cols-sm-2 row-cols-1 gx-4 gy-2">
//         {showupLoadImageData.map((ImgData, index) => (
//           <div key={index} className="col py" >
//             <div className="bg-white  py-2 rounded-2 shadow-sm" >
//               {/* Add iamge <img> */}

                 
//                 <img
//                   src={ImgData.image}
//                   className="rounded-2 img-fluid"
//                   style={{ width: "150px", height: "200px" }}
//                   alt={ImgData.name}
//                 />
//                 {/* <p>{newImgData.name}</p> */}
//                 {/* {console.log("Image URL:", ImgData.image)} */}
              
//              <div className="py-1 text-start flex-wrap    mx-2 "style={{height:"130px"}}>
//                <h4 className=" text-start">{ImgData.name}</h4>
//               <div  className=" overflow-hidden" style={{height:"100px"}}>
//                 <h className=" fs-6 ">{ImgData.descriptions}</h>
//               </div>

//              </div>
//               {/* </div> */}

//               {/* without size of button desplay */}
//               {/* {ImgData.size.length > 0 ? (
//                 <div className="row text-center row-cols-lg-6 row-cols-sm-6 row-cols-6 gx-2  m-2">
//                   {ImgData.size?.map((size, sIndex) => (
//                     <div key={sIndex} className="col text-center px-3 " >
//                       <button
//                         type="button"
//                         onClick={() => handleSizeClick(index, size)}
//                         className={`btn  ${
//                           selectedSizes[index]?.includes(size)
//                             ? "btn-success"
//                             : "btn-primary"
//                         }`}
//                         style={{
//                           width: "40px",
//                           height: "34px",
//                           borderRadius: "15px",
//                           fontSize: "15px",
//                           fontSize :12,
//                         }}
//                       >
//                         {size}
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               ) : null} */}
//               <h6>
//                 {/* <b>Selected Sizes:</b>{" "} */}
//                 {/* {selectedSizes[index]?.join(", ") || ""} */}
//               </h6>


//               <div className="py-1 px-2">
//                 <div className="row">
                    
//                   <div className="col">
//                 <h6 style={{marginTop: "-13px"}}><br /> ₹{"Price:   "+ImgData.price}</h6>
              
//                   </div>
//                   <div className="col">
//                      <button type="button" className="btn btn-warning" onClick={()=>CalByebtn(index, size)}>BUY NOW</button>
//                   </div>
//                 </div>
             
               
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* {(Bye === "Bye" ? <ByeProductCard SetBye={setBye} ></ByeProductCard> : null)} */}
//     </div>
//   );
// };

// export default ImgDetails;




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





