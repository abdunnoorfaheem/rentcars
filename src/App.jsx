import { Route, Routes } from 'react-router-dom'
import './App.css'
import Rootlayout from './components/layouts/Rootlayout'
import Home from './components/pages/Home'
import Product from './components/layouts/Product'

function App() {


  return (
  <>
     <Routes>
      <Route path='/' element={<Rootlayout/>}>
      <Route index element={<Home/>}/>   
      <Route path='/product' element={<Product/>}/>
      </Route>
     </Routes>
  </>
  )
}

export default App
