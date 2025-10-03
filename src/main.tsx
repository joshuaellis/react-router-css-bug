import { createRoot } from "react-dom/client";
import { createBrowserRouter, redirect } from "react-router";
import { RouterProvider } from "react-router/dom";
import BooksRoute from "./routes/books/route";
import PublishersRoute from "./routes/publishers/route";
import Layout from "./routes/layout";

const router = createBrowserRouter([
  {
    path: "/",
    loader: () => redirect("/company/books"),
  },
  {
    path: "/company",
    element: <Layout />,
    children: [
      {
        path: "books",
        element: <BooksRoute />,
      },
      {
        path: "publishers",
        element: <PublishersRoute />,
      },
    ],
  },
]);

const root = document.getElementById("root");

createRoot(root!).render(<RouterProvider router={router} />);
