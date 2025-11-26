
const GetData = ({ Customer }) => {
  return (
    <div className="container-fluid mt-5 pt-1">
      <h1 className="text-center mt-4">Show the customer order list</h1>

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
