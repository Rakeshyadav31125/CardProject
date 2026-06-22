
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import DigitalClock from './Digitalclock/DigitalClock';
import ProfileCard from './Digitalclock/ProfileCard/ProfileCard';
import Ratingstar from './Digitalclock/Ratingstar';
import NavBar from './Digitalclock/ProfileCard/Section/NavBar';
import ExpenseTraker from './Digitalclock/Expense Tracker/ExpenseTracker';

function App() {
  return (
    <div>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="path1" element={<DigitalClock />}></Route>
          <Route path="path3" element={<Ratingstar/>}></Route>
          <Route path="path4" element={<ExpenseTraker/>}></Route>
          
          <Route path="path2" element={<ProfileCard
            name="Surya 365"
            age="35"
            Biodata="cricketer from India"
           
          />}></Route>
        </Routes>
      </BrowserRouter>
  
      
    </div>
  );
}
export default App;
