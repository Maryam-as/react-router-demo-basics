import { useParams } from "react-router-dom";

function ProductDetailPage() {
  // params contains the dynamic path parameters (e.g., productId) from the current URL
  const params = useParams();

  return (
    <>
      <h1>Product Detail</h1>
      <p>{params.productId}</p>
    </>
  );
}

export default ProductDetailPage;
