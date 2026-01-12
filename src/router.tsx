import { BrowserRouter, Route, Routes } from "react-router-dom";

import AppLayout from "./layouts/AppLayout";
import AuthLayout from "./layouts/AuthLayout";

import HomeView from "./views/HomeView";
import LoginView from "./views/LoginView";
import HandleView from "./views/HandleView";
import DevTreeView from "./views/DevTreeView";
import ProfileView from "./views/ProfileView";
import RegisterView from "./views/RegisterView";
import NotFoundView from "./views/NotFoundView";

export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AuthLayout />}>
                    <Route path="/auth/login" element={<LoginView />} />
                    <Route path="/auth/register" element={<RegisterView />} />
                </Route>

                <Route path="/admin" element={<AppLayout />}>
                    <Route index={true} element={<DevTreeView />} />
                    <Route path="profile" element={<ProfileView />} />
                </Route>

                <Route path="/:handle" element={<AuthLayout />}>
                    <Route element={<HandleView />} index={true} />
                </Route>

                <Route path="/" element={<HomeView />} />

                <Route path="/404" element={<AuthLayout />} >
                    <Route index={true} element={<NotFoundView />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}