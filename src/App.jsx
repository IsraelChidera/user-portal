import { lazy, Suspense } from 'react'
import './App.css'
import ROUTES from "./routes/routesList.jsx";
import {FullPageSpinner} from "./components/loaders/index.jsx";

function App() {
  const UnauthenticatedApp = lazy(() => import('./app/UnauthenticatedApp.jsx'))

  return (
    <>
      <Suspense fallback={<FullPageSpinner/>}>
        <UnauthenticatedApp/>
      </Suspense>
    </>
  )
}

export default App
