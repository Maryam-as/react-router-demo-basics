import { Link } from "react-router-dom";

const PRODUCTS = [
  { id: "p1", title: "Product 1" },
  { id: "p2", title: "Product 2" },
  { id: "p3", title: "Product 3" },
];

function ProductsPage() {
  return (
    <>
      <h1>The Products Page</h1>
      <ul>
        {PRODUCTS.map((product) => (
          <li key={product.id}>
            {/* Use `relative="path"` to make the link relative to the current URL path instead of the root
             */}
            <Link to={product.id} relative="path">
              {product.title}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default ProductsPage;
