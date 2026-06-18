
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import DigitalClock from './Digitalclock/DigitalClock';
import ProfileCard from './Digitalclock/ProfileCard/ProfileCard';
import NavBar from './Digitalclock/ProfileCard/Section/NavBar';

function App() {
  return (
    <BrowserRouter>
     <NavBar/>
      <Routes>
        <Route path="path1" element={<DigitalClock />}></Route>
        <Route path="path2" element={<ProfileCard
          name="Surya 365"
          age="35"
          Biodata="React developer from India"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdZx-GfEi_UYUUDPA9VrXnczRdqv2L9Oa86ECPZsDoCvNfa-LsYJYnaYLhhtjah2_k1NKKJ095pZEC2DcjDG8ShVBVw73kkuB4UxBiwQ&s=10"
          alt="my photo"
        />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
