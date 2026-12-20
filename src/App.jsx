import { lazy } from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import Layout from './components/layout/Layout'

const Home = lazy(() => import('./routes/Home'))
const About = lazy(() => import('./routes/About'))
const Expertise = lazy(() => import('./routes/Expertise'))
const Work = lazy(() => import('./routes/Work'))
const Certifications = lazy(() => import('./routes/Certifications'))
const Contact = lazy(() => import('./routes/Contact'))
const NotFound = lazy(() => import('./routes/NotFound'))

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/expertise', element: <Expertise /> },
      { path: '/work', element: <Work /> },
      { path: '/experience', element: <Navigate to="/about#experience" replace /> },
      { path: '/certifications', element: <Certifications /> },
      { path: '/contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
], { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' })

export default function App() {
  return <RouterProvider router={router} />
}
