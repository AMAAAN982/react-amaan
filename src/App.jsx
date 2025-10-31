

import { Route } from "react-router-dom"
import { Routes } from "react-router-dom"
import Home from "./componenets/Home"
import LoginPage from "./componenets/Login"
import NavBar from "./componenets/navbar"
import CardPage from "./componenets/card-detail"
import Cart from "./componenets/cart"


let App = () => {

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/login" element={<LoginPage />}></Route>
        <Route path="/Card/:id" element={<CardPage />}></Route>
        <Route path="/Cart" element={<Cart/>}></Route>
      </Routes>
    </>

  )
}
export default App