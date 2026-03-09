import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Templates from './pages/Templates';
import CreateBioData from './pages/CreateBioData';
import Preview from './pages/Preview';
import Dashboard from './pages/Dashboard';
import { FormProvider } from './context/FormContext';

function App() {
    return (
        <FormProvider>
            <Router>
                <div className="min-h-screen flex flex-col bg-[#f9f9f9]">
                    <Navbar />
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/templates" element={<Templates />} />
                            <Route path="/create" element={<CreateBioData />} />
                            <Route path="/preview" element={<Preview />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </Router>
        </FormProvider>
    );
}

export default App;
