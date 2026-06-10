import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./Layouts/RootLayout.jsx";
import CheckoutPage from "./Pages/CheckoutPage.jsx";
import HomePage from "./Pages/HomePage.jsx";
import ShoppingCartProvider from "./contexts/ShoppingCartContext";
import AdminPage from "./Pages/AdminPage.jsx";
import { LanguageProvider } from "./contexts/LanguageContext.jsx";
// routes
const browserRouter = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "game",
        element: <App />,
      },
      {
        path: "checkout",
        element: <CheckoutPage />,
      },
      {
        path: "admin",
        element: <AdminPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
    <ShoppingCartProvider>
      <RouterProvider router={browserRouter} />
    </ShoppingCartProvider>
    </LanguageProvider>
  </StrictMode>
);
