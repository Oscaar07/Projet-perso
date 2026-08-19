import { Inventory } from './pages/Inventory'
import { Route, Routes } from 'react-router-dom'
import { NavBar } from './components/Navbar'
import { AddFood } from './pages/AddFood'
import { EditFood } from './pages/EditFood'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Dashboard } from './pages/Dashboard'

function App() {

    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">FoodOS</h1>
        <p className="text-gray-600 mb-4">Reduison le gaspillage alimentaire</p>
        <NavBar/>
        <Routes>
          <Route path="/" element={<ProtectedRoute><Inventory/></ProtectedRoute>}/>
          <Route path="/ajouter" element={<ProtectedRoute><AddFood/></ProtectedRoute>}/>
          <Route path="/modifier/:id" element={<ProtectedRoute><EditFood/></ProtectedRoute>}/>
          <Route path="/connexion" element={<Login/>}/>
          <Route path="/inscription" element={<Register/>}/>
          <Route path='/tableau-de-bord' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
        </Routes>
      </div>
    )
  }

  export default App