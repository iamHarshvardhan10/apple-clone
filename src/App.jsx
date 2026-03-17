import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/core/Navbar';
import Home from './components/core/Home';
import Footer from './components/core/Footer';


const App = () => {

  const location = useLocation()
  const hideLayout = location.pathname.startsWith('/dashboard')
  return (
    <>
      {!hideLayout && <Navbar />}
      <Routes>
        <Route path='/' element={<Home />} />

      </Routes>
      {!hideLayout && <Footer />}
    </>
  )
}

export default App;
