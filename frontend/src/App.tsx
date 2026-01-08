import { useState } from 'react'
import Login from './components/Login'
import Signup from './components/Signup'
import ForgotPassword from './components/ForgotPassword'

function App() {
  const [view, setView] = useState('login')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {view === 'login' && <Login setView={setView} />}
        {view === 'signup' && <Signup setView={setView} />}
        {view === 'forgot' && <ForgotPassword setView={setView} />}
      </div>
    </div>
  )
}

export default App