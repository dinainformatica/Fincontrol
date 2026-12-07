import { Navigate, Outlet } from "react-router";

import { useAuth } from "../hooks/useAuth";

import Loading from "../components/Loading/Loading";

function PublicRoute() {
    const { user, loading } = useAuth();

    if(loading) {
        return <Loading />
    }

    if(user) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}

export default PublicRoute;