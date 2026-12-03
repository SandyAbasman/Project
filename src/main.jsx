import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import 'driver.js/dist/driver.css'
import './styles/employer-driver-tour.css'
import App from './App.jsx'
import store  from './redux/store.js'
import { Provider } from 'react-redux'
import AppToastContainer from './components/AppToastContainer.jsx'
import { Analytics } from '@vercel/analytics/react'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <AppToastContainer />
      <App />
      <Analytics />
    </Provider>
  </StrictMode>,
)
