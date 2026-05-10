import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MuscleMint from "@/pages/MuscleMint";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MuscleMint />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
