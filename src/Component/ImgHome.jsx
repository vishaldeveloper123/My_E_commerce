import { useRef, useState } from "react";
import NOImage from "../assets/NOImage.jpg";

const ImgHome = ({ UploadData }) => {
  const [Button, setButton] = useState([ "S", "M", "L", " XL", "XXL"]);
  const [ButtonSize, setButtonSize] = useState("");

  const [SelectImage, setSelectImage] = useState(NOImage);

  const fileInputRef = useRef(null);

  const ElementdataProName = useRef();
  const ElementdataProDscrp = useRef();
  const ElementdataPrice = useRef();

  // 📂 When user selects an image from file dialog
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file); // create preview
      setSelectImage(imageUrl);
      
    }
    
  };

  // 📸 When image is clicked — open file selector
  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

 

  // ✅ Handle multiple size selection
  const SizeBtnCall = (Btntxt) => {
    setButtonSize((prevSizes) => {
      if (prevSizes.includes(Btntxt)) {
        // remove size if already selected
        return prevSizes.filter((size) => size !== Btntxt);
      } else {
        // add new size
        return [...prevSizes, Btntxt];
      }
    });
  };

  // 📤 When "upload" button is clicked
  const Upload = (event) => {
    event.preventDefault();
    // console.log("Upload button clicked!");

     // ---------- VALIDATION ----------
  if (SelectImage === NOImage) {
    alert("Please select an image!");
    return;
  }

   if (!ElementdataProName.current.value.trim()) {
    alert("Please enter product name!");
    return;
  }

  if (!ElementdataProDscrp.current.value.trim()) {
    alert("Please enter product description!");
    return;
  }
  
  if (!ElementdataPrice.current.value.trim()) {
    alert("Please enter price!");
    return;
  }


    let Image = SelectImage;
    let ProName = ElementdataProName.current.value;
    let ProDscrp = ElementdataProDscrp.current.value;
    let BtnSize = ButtonSize;
    let Price = ElementdataPrice.current.value;

    fileInputRef.current.value = "";
    ElementdataProName.current.value = "";
    ElementdataProDscrp.current.value = "";
    setButtonSize("");
    ElementdataPrice.current.value = "";
    setSelectImage(NOImage);

    

    UploadData(Image, ProName, ProDscrp, BtnSize, Price);
  };

  return (
    <div className="container bg-white text-center  py-5 my-4">
      <form
        className="row row-cols-lg-2 row-cols-sm-1 row-cols-1 texr-center py-3 px-3"
        onSubmit={Upload} // ✅ only trigger on submit, not click
      >
        <div className="col py-1 ">
          <div className=" col  bg-white  text-center  py-2  ">
            <div className=" bg-white border-2">
              <img
                className="img-fluid w-50 h-50  rounded-3 border border-3 border-dark "
                src={SelectImage}
                style={{ cursor: "pointer" }}
                onClick={handleButtonClick} // 👈 click to open file
              />
            </div>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            style={{ display: "none" }}
            accept="image/*"
          />
        </div>

        <div className="col bg-white my-2   text-center">
          <div className="row row-cols-lg-1 row-cols-sm-2 row-cols-1 py-2 gy-2 ">
            <div className="col ">
              <div>
                <input
                  type="text"
                  placeholder="PRODUCT NAME"
                  autoComplete="PRODUCT NAME"
                  ref={ElementdataProName}
                />
              </div>
            </div>

            <div className="col  ">
              <div>
                <textarea
                  style={{ resize: "none" }}
                  rows="4"
                  cols="30"
                  placeholder="Products Description"
                  autoComplete="Products Description"
                  ref={ElementdataProDscrp}
                ></textarea>
              </div>
            </div>
          </div>
          <div className="row text-center row-cols-lg-1  row-cols-sm-2 row-cols-1 gx-4 gy-4 py-4 ">
            <div className=" col text-start    bg-warning">
              <div className="col text-center   gx-2">
                <div className=" text-start py-2">
                  {" "}
                  <span>
                    <h4>
                      Size chart :
                      <div className="row text-center row-cols-lg-5 ">
                        {Button.map((Btntxt, index) => (
                          <div className="col py-2" key={Btntxt}>
                            <div>
                              <button
                                type="button"
                                className={`btn my-2 mx-2 ${ButtonSize.includes(Btntxt) ? "btn-success"  : "btn-light"}`} 
                                onClick={() => SizeBtnCall(Btntxt)}
                              >
                                {Btntxt}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </h4>
                  </span>
                </div>
              </div>
            </div>

            <div className="col text-center bg-warning">
              <div className=" col text-start gx-2 ">
                <div className=" text-start py-2">
                  <span>
                    <h4>
                      price ₹ :
                      <input
                        className=" w-50  my-2 border border-2 rounded-2"
                        autoComplete="Price"
                        type="text"
                        ref={ElementdataPrice}
                      />
                    </h4>
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="col text-start">
            <h1>
              <span>
                price :₹{" "}
                <input className="w-25" ref={ElementdataPrice} type="text" />
              </span>
            </h1>
          </div> */}

          <div>
            <button className=" btn btn-success ">upload</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ImgHome;
