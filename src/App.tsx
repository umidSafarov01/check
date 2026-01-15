import { Route, Routes } from "react-router-dom"
import SettingPage from "./pages/SettingPage"


function App() {

  return (
   <div className="">
    <Routes>
      <Route element={<SettingPage/>} path="/settings"/>
    </Routes>
   </div>
  )
}

export default App
