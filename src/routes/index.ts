import SignIn from "@/views/Auth/SignIn";
import Home from "@/views/Home";

// Define routes
const authProtectedRoutes = [{ path: "/", component: Home }];

const publicRoutes = [{ path: "/sigin-in", component: SignIn }];

export { authProtectedRoutes, publicRoutes };
