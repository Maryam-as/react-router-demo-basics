import { Outlet } from "react-router-dom";

import MainNavigation from "../components/MainNavigation";

function RootLayout() {
  return (
    <>
      <MainNavigation />
      {/* <Outlet> renders the matched child route's element inside the parent layout */}
      <Outlet />
    </>
  );
}
export default RootLayout;
