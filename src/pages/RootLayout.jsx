import { Outlet } from "react-router";

function RootLayout() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Outlet />
    </div>
  );
}

export default RootLayout;
