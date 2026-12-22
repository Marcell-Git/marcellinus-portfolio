import React from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import ProjectPage from './pages/ProjectPage';

const Layout = () => (
  <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <Header />
      <Outlet />
      <ScrollRestoration />
    </MotionConfig>
  </LazyMotion>
);

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/projects/:slug', element: <ProjectPage /> },
      { path: '*', element: <ProjectPage /> },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
