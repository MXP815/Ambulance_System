import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Login from './pages/login'
import Dashboard from './pages/dashboard'
import DispatchList from './pages/dispatch'
import AmbulanceList from './pages/ambulance'
import HospitalList from './pages/hospital'
import UserList from './pages/user'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="dispatch" element={<DispatchList />} />
        <Route path="ambulance" element={<AmbulanceList />} />
        <Route path="hospital" element={<HospitalList />} />
        <Route path="user" element={<UserList />} />
      </Route>
    </Routes>
  )
}

export default App
