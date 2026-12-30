import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { ToastContainer } from 'react-toastify';
import { router } from './routes/index';
import GlobaStyles from './styles/globalStyles';
import { RouterProvider } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    <GlobaStyles />
    <ToastContainer autoClose={2000} theme="dark" />
  </StrictMode>
);
