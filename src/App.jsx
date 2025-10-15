import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import UserForm from "./components/forms";
import UserTable from "./components/table";
import DetailProvider from './components/pro'
import SideBar from "./components/sidebar";
import NavBar from "./components/header";



function App() {

  return (
    <DetailProvider>

      <Router>
        <NavBar />
        <div style={{ display: "flex" }}>
          <SideBar />
          <Routes>
            <Route path="/" element={<UserForm />} />
            <Route path="/table" element={<UserTable />}>
            </Route>
          </Routes>
        </div>
      </Router>

    </DetailProvider>


  )


}

export default App
