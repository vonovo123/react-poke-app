import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import MainPage from './pages/MainPage/index.tsx'
import DetailPage from './pages/DetailPage/index.tsx'
import LoginPage from './pages/LoginPage/LoginPage.tsx'
import Navbar from './components/Navbar.tsx'
//import Child from './components/Child'
const Layout = () => {
  return (
    <>
      <Navbar></Navbar>
      <br />
      <br />
      <br />
      <div className="content">
        <Outlet></Outlet>
      </div>
    </>
  )
} 
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<MainPage/>}></Route>
          <Route path="/pokemon/:id" element={<DetailPage/>}></Route>
          <Route path="login" element={<LoginPage/>}></Route>
        </Route> 
      </Routes>
    </BrowserRouter>
  
  )}

  export default App