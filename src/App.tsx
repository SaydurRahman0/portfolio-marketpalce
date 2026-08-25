import React, { useState, useEffect, useCallback } from 'react';
import { ToastProvider, useToast } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { api } from './lib/api';
import { IProject, ICategory, ISiteSettings, IOrder } from './types';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { AuthModal } from './components/common/AuthModal';
import { WhatsAppFloating } from './components/common/WhatsAppFloating';
import { ManualCheckoutModal } from './components/marketplace/ManualCheckoutModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { CustomerDashboard } from './pages/CustomerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';

function AppContent() {
  const { user, isAuthenticated, isAdmin, openAuthModal } = useAuth();
  const { success } = useToast();

  const [currentPage, setCurrentPage] = useState<string>('home');
  const [currentParam, setCurrentParam] = useState<string | undefined>(undefined);
  const [projects, setProjects] = useState<IProject[]>([]);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [settings, setSettings] = useState<ISiteSettings | null>(null);
  const [isLoadingInitial, setIsLoadingInitial] = useState<boolean>(true);

  // Manual Checkout modal
  const [checkoutProject, setCheckoutProject] = useState<IProject | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);

  const fetchGlobalData = useCallback(async () => {
    try {
      const [projRes, catRes, setRes] = await Promise.all([
        api.getProjects({ limit: 50 }),
        api.getCategories(),
        api.getSettings(),
      ]);

      if (projRes.projects) setProjects(projRes.projects);
      if (catRes.categories) setCategories(catRes.categories);
      if (setRes.settings) setSettings(setRes.settings);
    } catch (err) {
      console.error('Error loading initial marketplace data:', err);
    } finally {
      setIsLoadingInitial(false);
    }
  }, []);

  useEffect(() => {
    fetchGlobalData();
  }, [fetchGlobalData]);

  const handleNavigate = (page: string, param?: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Guard dashboard route
    if (page === 'dashboard' && !isAuthenticated) {
      openAuthModal('login');
      return;
    }

    // Guard admin route
    if (page === 'admin') {
      if (!isAuthenticated) {
        openAuthModal('login');
        return;
      }
      if (!isAdmin) {
        alert('Access denied. Administrator privileges required.');
        return;
      }
    }

    setCurrentPage(page);
    setCurrentParam(param);
  };

  const handleOpenBuyProject = (project: IProject) => {
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }
    setCheckoutProject(project);
    setIsCheckoutOpen(true);
  };

  const handleOrderCreated = (order: IOrder) => {
    fetchGlobalData();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#E0E0E0] selection:bg-blue-600 selection:text-white font-sans">
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        settings={settings}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            projects={projects}
            settings={settings}
            onNavigate={handleNavigate}
            onBuyProject={handleOpenBuyProject}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            settings={settings}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage
            projects={projects}
            categories={categories}
            initialCategory={currentParam || 'all'}
            onViewProject={slug => handleNavigate('project-detail', slug)}
            onBuyProject={handleOpenBuyProject}
          />
        )}

        {currentPage === 'project-detail' && currentParam && (
          <ProjectDetailsPage
            slug={currentParam}
            settings={settings}
            onBack={() => handleNavigate('projects')}
            onViewProject={slug => handleNavigate('project-detail', slug)}
            onBuyProject={handleOpenBuyProject}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            settings={settings}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            settings={settings}
          />
        )}

        {currentPage === 'dashboard' && (
          <CustomerDashboard
            initialTab={currentParam || 'projects'}
            settings={settings}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'admin' && isAdmin && (
          <AdminDashboard
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        settings={settings}
      />

      {/* Floating WhatsApp Quick Action Button */}
      <WhatsAppFloating settings={settings} />

      {/* Global Authentication Modal */}
      <AuthModal />

      {/* Manual Checkout & Payment Modal */}
      <ManualCheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => {
          setIsCheckoutOpen(false);
          setCheckoutProject(null);
        }}
        project={checkoutProject}
        settings={settings}
        onOrderCreated={handleOrderCreated}
      />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ToastProvider>
  );
}
