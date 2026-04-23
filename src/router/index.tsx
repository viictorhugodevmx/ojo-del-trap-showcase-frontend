import { createBrowserRouter } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';
import HomePage from '../pages/public/HomePage';
import VideosPage from '../pages/public/VideosPage';
import ScenePage from '../pages/public/ScenePage';
import StorePage from '../pages/public/StorePage';
import ContactPage from '../pages/public/ContactPage';
import AdminLoginPage from '../pages/admin/AdminLoginPage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminVideosPage from '../pages/admin/AdminVideosPage';
import AdminScenePostsPage from '../pages/admin/AdminScenePostsPage';
import AdminPhotosPage from '../pages/admin/AdminPhotosPage';
import AdminProductsPage from '../pages/admin/AdminProductsPage';
import AdminContactsPage from '../pages/admin/AdminContactsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'videos', element: <VideosPage /> },
      { path: 'scene', element: <ScenePage /> },
      { path: 'store', element: <StorePage /> },
      { path: 'contact', element: <ContactPage /> },
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboardPage /> },
      { path: 'login', element: <AdminLoginPage /> },
      { path: 'videos', element: <AdminVideosPage /> },
      { path: 'scene-posts', element: <AdminScenePostsPage /> },
      { path: 'photos', element: <AdminPhotosPage /> },
      { path: 'products', element: <AdminProductsPage /> },
      { path: 'contacts', element: <AdminContactsPage /> },
    ],
  },
]);