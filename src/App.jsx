import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./Component/Header";
import Sidebar from "./Component/Sidebar";
import Deshboard from "./Pages/Deshboard/Deasboard";

import Adduser from "./Pages/Adduser/Adduser";
import Components from "./Pages/Components/Components";
import Forms from "./Pages/Forms/Forms";
import Users from "./Pages/Users/Users";

function App() {
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Sidebar/>

    <Routes>
    <Route path="/" element={<Deshboard/>}/>
    <Route path="/Users" element={<Users/>}/>
    <Route path="/Compoenets" element={<Components/>}/>
    <Route path="/Forns" element={<Forms/>}/>
    <Route math="/Addusers" element={<Adduser/>}/>

    </Routes>
    </BrowserRouter>

    </>
  )
}