import React from 'react';
import ReactDOM from 'react-dom/client';
import './css/index.css';
import App from './App';
import {createBrowserRouter, useRouteError} from "react-router";
import {RouterProvider} from "react-router/dom";
import About from "./About";
import Login from "./auth/Login"
import Register from "./auth/Register";
import AuthLayout from "./auth/AuthLayout";
import Dashboard from "./Dashboard/Dashboard";
import MusicIndex from "./Dashboard/MusicIndex";
import MusicCreate from "./Dashboard/MusicCreate";
import MusicEdit from "./Dashboard/MusicEdit";
import MusicLayout from "./Dashboard/MucisLayout";
import AuthorLayout from "./Dashboard/authors/AuthorLayout";
import AuthorIndex from "./Dashboard/authors/AuthorIndex";
import AuthorCreate from "./Dashboard/authors/AuthorCreate";
import AuthorEdit from "./Dashboard/authors/AuthorEdit";
import SongsLayout from "./Dashboard/songs/SongsLayout";
import SongsIndex from "./Dashboard/songs/SongsIndex";
import SongEdit from "./Dashboard/songs/SongEdit";
import ForgotPassword from "./auth/ForgotPassword";
import {Search} from "./Components/Search/Search";
import {Player} from "./Components/Player";
import {RootErrorBoundary} from "./RootErrorBoundary";

const root = ReactDOM.createRoot(document.getElementById('root'));


let router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        ErrorBoundary: RootErrorBoundary,
        loader: () => {
        },
        children: [
            {
                path: "/",
                Component: Player,
                loader: () => {},
            },
            {
                path: "/search",
                Component: Search,
                loader: () => {
                },
            },
        ]
    },
    {
        path: "/dashboard",
        Component: Dashboard,
        loader: () => {
        },
        children: [
            {
                path: "songs", Component: SongsLayout, children: [
                    {path: "", Component: SongsIndex},
                    {path: "create", Component: MusicCreate},
                    {path: "edit/:id", Component: SongEdit},
                ]
            },
            {
                path: "authors", Component: AuthorLayout, children: [
                    {path: "", Component: AuthorIndex},
                    {path: "create", Component: AuthorCreate},
                    {path: "edit/:id", Component: AuthorEdit},
                ]
            },
            {
                path: "albums", Component: MusicLayout, children: [
                    {path: "", Component: MusicIndex},
                    {path: "create", Component: MusicCreate},
                    {path: "edit/:id", Component: MusicEdit},
                ]
            },


            // {path: "delete/:id", Component: Music},
        ]
    },
    {
        path: 'auth',
        Component: AuthLayout,
        children: [
            {path: 'login', Component: Login},
            {path: 'register', Component: Register},
            {path: 'forgot', Component: ForgotPassword}
        ]
    },
    {
        path: "/about",
        Component: About,
        loader: () => {
        },
    },
    {
        path: "/",
        Component: About,
        loader: () => {
        },
    },

]);

root.render(
    <RouterProvider router={router}/>,
);

