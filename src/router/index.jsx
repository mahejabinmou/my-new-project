import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";

import MultiStepForm from "../components/MultiStepForm/MultiStepForm";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <MultiStepForm />,
      },
    ],
  },
]);
