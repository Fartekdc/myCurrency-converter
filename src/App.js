
import './App.css';

import NavBar from './navbar';
import Home from './home';
import Footer from './footer';
import { BrowserRouter as Router, Routes,Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <NavBar></NavBar>
      
      <Home></Home>
      <Routes>
         
      <Route>
         
      </Route>
      </Routes>
      <Footer></Footer>
    </Router>
  );
}

export default App;
