import Header from "./components/header.jsx";
import CoreConcepts from "./components/coreConcepts.jsx";
import Examples from "./components/examples.jsx";
 import { Fragment } from "react";  

function App() {


  return (
    <>
      <Header /> 
      <main>
        <CoreConcepts />
        <Examples />
      </main>

    </>
  );
}

export default App;
