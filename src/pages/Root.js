import { Outlet } from "react-router-dom";

import MainNavigation from "../components/MainNavigation";
import classes from "./Root.module.css";

function RootLayout() {
  return (
    <>
      <MainNavigation />
      {/* <Outlet> renders the matched child route's element inside the parent layout */}
      <main className={classes.content}>
        <Outlet />
      </main>
    </>
  );
}
export default RootLayout;
