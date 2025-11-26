

// const GetData = ({ Customer }) => {
//   return (
//     <>
//       <div
//         className="container-fluid text-start bg-light text-start"
//         style={{ marginTop: "75px" }}
//       >
//         <h1>this is get Data</h1>

//         <div className="d-flex justify-content-center container-fluid text-center">
//           <table className="table table-hover">
//             <thead>
//               <tr className="table-danger">
//                 <th>ProductName</th>
//                 <th>Product-Size</th>
//                 <th>Price</th>
//                 <th>Customer Name</th>
//                 <th>Contact</th>
//                 <th>Address</th>
//               </tr>
//             </thead>

//             <tbody>
//               {Customer.map((cust, index) => (
//                 <tr key={index}>
//                   <td>{cust.ShirtName}</td>
//                   <td>{cust.ShirtPrc}</td>
//                   <td>{cust.ShirtSize}</td>
//                   <td>{cust.CustName}</td>
//                   <td>{cust.CustCont}</td>
//                   <td>{cust.CustAdd}</td>
//                 </tr>
//               ))}
              
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </>
//   );
// };

// export default GetData;

const GetData = ({ Customer }) => {
  return (
    <div className="container-fluid mt-5">
      <h1 className="text-center mb-4">This is Get Data</h1>

      <div className="table-responsive">
        <table className="table table-hover table-bordered text-center">
          <thead className="table-danger">
            <tr>
              <th>Product Name</th>
              <th>Product Size</th>
              <th>Price</th>
              <th>Customer Name</th>
              <th>Contact</th>
              <th>Address</th>
            </tr>
          </thead>

          <tbody>
            {Customer.map((cust, index) => (
              <tr key={index}>
                <td>{cust.ShirtName}</td>
                <td>{cust.ShirtSize}</td>
                <td>{cust.ShirtPrc}</td>
                <td>{cust.CustName}</td>
                <td>{cust.CustCont}</td>
                <td>{cust.CustAdd}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GetData;
