/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import PendingApproval from './pages/PendingApproval';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Overview from './pages/dashboard/Overview';

// Animals
import AnimalsIndex from './pages/dashboard/Animals/index';
import AnimalCreate from './pages/dashboard/Animals/create';
import AnimalUpdate from './pages/dashboard/Animals/update';

// Alimentation
import AlimentationIndex from './pages/dashboard/Alimentation/index';
import AlimentationCreate from './pages/dashboard/Alimentation/create';
import AlimentationUpdate from './pages/dashboard/Alimentation/update';

// Employees
import EmployeesIndex from './pages/dashboard/Employees/index';
import EmployeeCreate from './pages/dashboard/Employees/create';
import EmployeeUpdate from './pages/dashboard/Employees/update';

// InfoVariable (Suivi Santé)
import InfoVariableIndex from './pages/dashboard/InfoVariable/index';
import InfoVariableCreate from './pages/dashboard/InfoVariable/create';
import InfoVariableUpdate from './pages/dashboard/InfoVariable/update';

// Soins (Vétérinaire)
import SoinsIndex from './pages/dashboard/Soins/index';
import SoinCreate from './pages/dashboard/Soins/create';
import SoinUpdate from './pages/dashboard/Soins/update';

// Aliments
import AlimentsIndex from './pages/dashboard/Aliments/index';
import AlimentCreate from './pages/dashboard/Aliments/create';
import AlimentUpdate from './pages/dashboard/Aliments/update';

// Mouvements Stock
import StocksIndex from './pages/dashboard/Stocks/index';
import StockCreate from './pages/dashboard/Stocks/create';
import StockUpdate from './pages/dashboard/Stocks/update';

import Profile from './pages/dashboard/Profile';

// E-Commerce & Vitrine
import CarouselImagesIndex from './pages/dashboard/CarouselImages/index';
import ProductsIndex from './pages/dashboard/Products/index';
import ProductsCreate from './pages/dashboard/Products/create';
import ProductsUpdate from './pages/dashboard/Products/update';
import CommandesIndex from './pages/dashboard/Commande/index';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Page publique */}
          <Route path="/" element={<LandingPage />} />

          {/* Page en attente (accessible aux comptes non encore approuvés) */}
          <Route
            path="/pending"
            element={
              <ProtectedRoute allowPending>
                <PendingApproval />
              </ProtectedRoute>
            }
          />

          {/* Dashboard – protégé : authentifié + rôle approuvé */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<Overview />} />

            {/* Animaux */}
            <Route path="animaux" element={<AnimalsIndex />} />
            <Route path="animaux/create" element={<AnimalCreate />} />
            <Route path="animaux/update/:slug" element={<AnimalUpdate />} />

            {/* Alimentation */}
            <Route path="alimentation" element={<AlimentationIndex />} />
            <Route path="alimentation/create" element={<AlimentationCreate />} />
            <Route path="alimentation/update/:slug" element={<AlimentationUpdate />} />

            {/* Suivi Santé (InfoVariable) */}
            <Route path="info-variable" element={<InfoVariableIndex />} />
            <Route path="info-variable/create" element={<InfoVariableCreate />} />
            <Route path="info-variable/update/:slug" element={<InfoVariableUpdate />} />

            {/* Vétérinaire (Soins) */}
            <Route path="veterinaire" element={<SoinsIndex />} />
            <Route path="veterinaire/create" element={<SoinCreate />} />
            <Route path="veterinaire/update/:slug" element={<SoinUpdate />} />

            {/* Employés */}
            <Route path="employes" element={<EmployeesIndex />} />
            <Route path="employes/create" element={<EmployeeCreate />} />
            <Route path="employes/update/:slug" element={<EmployeeUpdate />} />

            {/* Aliments */}
            <Route path="aliments" element={<AlimentsIndex />} />
            <Route path="aliments/create" element={<AlimentCreate />} />
            <Route path="aliments/update/:slug" element={<AlimentUpdate />} />

            {/* Stocks */}
            <Route path="stocks" element={<StocksIndex />} />
            <Route path="stocks/create" element={<StockCreate />} />
            <Route path="stocks/update/:slug" element={<StockUpdate />} />

            <Route path="profil" element={<Profile />} />

            {/* Vitrine & E-Commerce */}
            <Route path="carousel-images" element={<CarouselImagesIndex />} />
            <Route path="products" element={<ProductsIndex />} />
            <Route path="products/create" element={<ProductsCreate />} />
            <Route path="products/update/:id" element={<ProductsUpdate />} />
            <Route path="commandes" element={<CommandesIndex />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}
