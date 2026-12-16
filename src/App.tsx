import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import AppLayout from './Layout/AppLayout';
import SectionLayout from './Layout/SectionLayout';
import Overview from './components/Pages/Overview';
import PageNotFound from './components/Pages/PageNotFound';

import './App.css'

const App: React.FC = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route element={<SectionLayout />}>
              <Route path="/" element={<Overview />} />
              <Route path="*" element={<PageNotFound />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
