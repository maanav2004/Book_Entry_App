import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<BookForm />} />
        <Route path="/list" element={<BookList />} />
      </Routes>
    </>
  );
}

export default App;
