import React, { Suspense } from "react";
import ProtextedRouted from "./ProtextedRouted";
import { Route, Routes } from "react-router-dom";
import Loading from "../components/mui/Loading";
import { routes } from "./routes";

const AppRouter = () => {
  const renderRouter = (routes) => {
    return routes?.map((route, index) =>
      route.protected ? (
        <Route key={index} element={<ProtextedRouted />}>
          <Route path={route.path} element={route.element}>
            {route?.children && renderRouter(route.children)}
          </Route>
        </Route>
      ) : (
        // Normal (qorumasız) marşrutlar
        // Əgər children massivi varsa (və boş deyilsə), &&-dən sonrakı hissəni icra edir.Yoxdursa, heç nə etmir.
        <Route key={index} path={route.path} element={route.element}>
          {route?.children && renderRouter(route.children)}
        </Route>
      ),
    );
  };
  return (
    <>
      <Suspense fallback={<Loading />}>
        <Routes>{renderRouter(routes)}</Routes>
      </Suspense>
    </>
  );
};

export default AppRouter;
