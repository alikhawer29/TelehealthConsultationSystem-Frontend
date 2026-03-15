import "bootstrap/dist/css/bootstrap.css";
import "./Assets/css/style.css";
import Routers from "./Routers";
import Toast from "./Components/Toast";
import ErrorBoundary from "./Components/ErrorBoundary";
import { Suspense } from "react";
import { Spinner } from "react-bootstrap";

const App = () => (
  <>
    {/* 
    <Routers />
    <Toast /> */}
    <ErrorBoundary>
      <Suspense fallback={<div className="fallBackSpinner2"><Spinner /></div>}>
        <Routers />
      </Suspense>
      <Toast />
    </ErrorBoundary>
  </>
);

export default App;
