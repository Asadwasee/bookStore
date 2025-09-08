import Contact from "./component/Contact"
import Login from "./component/Login"
import Signup from "./component/Signup"
import Courses from "./courses/Courses"
import Home from "./home/Home"
import { Route, Routes } from "react-router-dom"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Courses />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </>
  )
}

export default App