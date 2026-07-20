import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// #region agent log
fetch('http://127.0.0.1:7424/ingest/227933ee-653e-4a76-a719-500a61a2bc0b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'bd6a14'},body:JSON.stringify({sessionId:'bd6a14',location:'main.jsx:boot',message:'React boot starting',data:{hasRoot:!!document.getElementById('root')},timestamp:Date.now(),hypothesisId:'C'})}).catch(()=>{});
// #endregion

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
