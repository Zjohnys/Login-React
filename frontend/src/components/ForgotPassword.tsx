import { useState } from 'react'
import axios from 'axios'
import { Mail, ArrowLeft } from 'lucide-react'

interface ForgotPasswordProps {
  setView: (view: string) => void
}

const ForgotPassword = ({ setView }: ForgotPasswordProps) => {
  const [email, setEmail] = useState('')

  const handleForgot = async () => {
    try {
      await axios.post('http://localhost:5000/forgot-password', { email })
      alert('Password reset email sent')
      setView('login')
    } catch (err) {
      alert('Failed to send email')
    }
  }

  return (
    <div className="bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Reset Password</h2>
        <p className="text-gray-600">Enter your email to receive reset instructions</p>
      </div>
      
      <div className="space-y-6">
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50"
          />
        </div>
        
        <button 
          onClick={handleForgot} 
          className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          Send Reset Email
        </button>
        
        <div className="text-center">
          <button 
            onClick={() => setView('login')} 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Sign In
          </button>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword