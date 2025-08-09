import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/Home";
import ProductsPage from "./pages/Products";
import RootLayout from "./pages/Root";
import ErrorPage from "./pages/Error";
import ProductDetailPage from "./pages/ProductDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      // `index: true` designates this route as the default child route for its parent,
      // meaning it will render when the parent path ("/") is matched exactly.
      { index: true, element: <HomePage /> },
      { path: "products", element: <ProductsPage /> },
      // Dynamic path parameter (:productId) allows matching and capturing product IDs from the URL
      { path: "products/:productId", element: <ProductDetailPage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
