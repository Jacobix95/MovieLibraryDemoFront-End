import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import AddMovie from './AddMovie';
import Login from './Login';
import ViewAllMovies from './ViewAllMovies';
import EditMovie from './EditMovie';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddMovie />} />
            <Route path="/login" element={<Login />} />
            <Route path="/view" element={<ViewAllMovies />} />
            <Route path="/edit/:id" element={<EditMovie />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
