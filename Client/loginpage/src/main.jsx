import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import '../../Emergency/src/index.css'
import '../../properties/src/index.css'
import '../../home_services/src/index.css'
import '../../Healthcare/src/index.css'
import '../../Events_1/src/index.css'
import '../../Education/src/index.css'
import '../../Hotels/src/index.css'
import '../../Tourism/src/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)