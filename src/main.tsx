import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router";
import RootLayout from './RootLayout.tsx';
import App from './app/App.tsx';
import Login from './lib/auth/pages/Login.tsx';
import Signup from './lib/auth/pages/Signup.tsx';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<App />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route path="/services" element={<Services />} /> */}
        {/* <Route path="/about" element={<About />} /> */}
        {/* <Route path="/dashboard" element={<Userlayout />}> */}
        {/* <Route index element={<Userhome />} /> */}
        {/* <Route path="profile" element={<Userprofile />} /> */}
        {/* .... */}
        {/* </Route> */}
        {/* <Route path="oauth/success" element={<OAuthSuccess />} /> */}
        {/* <Route path="oauth/failure" element={<OAuthSuccess />} /> */}

      </Route>
    </Routes>
  </BrowserRouter>,
)
