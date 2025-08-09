import { Link, useParams } from "react-router-dom";

function ProductDetailPage() {
  // params contains the dynamic path parameters (e.g., productId) from the current URL
  const params = useParams();

  return (
    <>
      <h1>Product Detail</h1>
      <p>{params.productId}</p>
      <p>
        {/* `to=".."` navigates up one route level */}
        {/* `relative="path"` makes the navigation relative to the current URL path instead of absolute from the root */}
        <Link to=".." relative="path">
          Back
        </Link>
      </p>
    </>
  );
}

export default ProductDetailPage;
