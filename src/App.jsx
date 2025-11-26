import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Container from "./Component/Container";
import { useState } from "react";

import { productData } from "./Component/ProductData";
import Header from "./Component/Header";
import { ImageDetailsContext } from "./Store/ImageDetailsStore";

function App() {
  const [upLoadImage, setupLoadtImage] = useState(productData);

  const [ShowGetData, setGetData] = useState([]);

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

  const Access = (ShrName, ShrPrc, ShrSize, Uname, Ucontact, Uaddress) => {
    const newGetData = [
      ...ShowGetData,
      {
        ShirtName: ShrName,
        ShirtPrc: ShrPrc,
        ShirtSize: ShrSize,
        CustName: Uname,
        CustCont: Ucontact,
        CustAdd: Uaddress,
      },
    ];

    setGetData(newGetData);
  };

  return (
    <ImageDetailsContext.Provider
      value={{ handleUploadData, upLoadImage, Access, ShowGetData }}
    >
      <Container>
        <Header></Header>
      </Container>
    </ImageDetailsContext.Provider>
  );
}

export default App;
