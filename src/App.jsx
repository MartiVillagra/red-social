import './App.css'
import { useState } from 'react'
import ListaUsuarios from './components/ListaUsuarios'
import Muro from './components/Muro'
import ListaPosts from './components/ListaPosts'

function App() {
  const [users, setUsers] = useState([]);
  return (
    <main className="min-h-screen bg-gray-100 flex justify-center items-start p-6">
      <div className="w-full max-w-xXl">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          React Likes
        </h1>
        <ListaUsuarios users={users} setUsers={setUsers}/>
        <ListaPosts  users={users}/>
        <Muro/>
      </div>
    </main>
  )
}

export default App
