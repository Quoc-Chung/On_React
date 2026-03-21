import './App.css'
import {Header , Footer} from './components'
import {Routes, Route} from 'react-router'
import {HomePage, Bai1,Bai2,Bai3,Bai4} from './pages' 
function App() {


  return (
        <div className="flex flex-col h-screen"> 
          <Header /> 
          <div className="flex-1 overflow-y-auto "> 
              <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/bai1" element={<Bai1 />} />
                    <Route path="/bai2" element={<Bai2 />} />
                    <Route path="/bai3" element={<Bai3 />} />
                    <Route path="/bai4" element={<Bai4 />} />
              </Routes>
          </div>

          <Footer /> 
       
        </div>       
  )
}

export default App
