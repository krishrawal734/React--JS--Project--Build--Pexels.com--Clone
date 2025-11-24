
import './App.css';
import Navbar from './components/Navbar';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from "./components/Home";
import Save from "./components/Save";

function App() {
  const [images, setImages] = useState([]);
  const [search, setSearch] = useState("nature");

  const API_KEY = "JkJ4QMVYS88HgXADmOpUOwwcxSU8Fgxkxo3ZIwoAjs2lmPHxD4fGuZdT";

  const fetchImages = async () => {
    try {
      const res = await axios.get(
        `https://api.pexels.com/v1/search?query=${search}&per_page=12`,
        {
          headers: {
            Authorization: API_KEY
          }
        }
      );
      setImages(res.data.photos);
      console.log("Fetched images:", res.data.photos);
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  };

  useEffect(() => {
    fetchImages();
  }, [search]);

  return (
    <>
      <Router>
        <Navbar setSearch={setSearch} />
        <Routes>
          <Route path="/" element={<Home images={images} />} />
          <Route path="/save" element={<Save />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
