import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Routing from "./Tasks/Routing";
import StringGenerator from "./Tasks/StringGenerator";
import Translator from "./Tasks/Translator";
import NotFound from "./Tasks/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Routing />} />

        <Route
          path="/string-generator"
          element={<StringGenerator />}
        />

        <Route
          path="/translator"
          element={<Translator />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;