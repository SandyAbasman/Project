import { Outlet } from "react-router";

function RootLayout() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden">
      <Outlet />
    </div>
  );
}

export default RootLayout;
