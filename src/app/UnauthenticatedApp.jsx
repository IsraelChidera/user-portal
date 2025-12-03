import {Suspense} from "react";
import {Routes, Route} from "react-router-dom";
import routesList from "../routes/routesList.jsx";
import {FullPageSpinner} from "../components/loaders/index.jsx";

const UnauthenticatedApp = () => {
  const publicRoutes = Object.values(routesList).filter((route) => !route.isPrivate);

  return (
    <Routes>
      {publicRoutes.map(({component: Element, ...rest}, index) => (
        <Route
          key={`auth-route-${index}`}
          path={rest.path}
          element={
            <Suspense fallback={<FullPageSpinner/>}>
              <Element/>
            </Suspense>
          }
        />
      ))}
    </Routes>
  );
};

export default UnauthenticatedApp;
