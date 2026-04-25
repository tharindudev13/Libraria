import { Outlet } from "react-router";

function AdminLayout() {
	return (
		<div className="min-h-screen bg-[#eef6ff]">
			<Outlet />
		</div>
	);
}

export default AdminLayout;
