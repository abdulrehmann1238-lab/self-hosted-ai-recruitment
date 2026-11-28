import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { LandingPage } from './components/landing/LandingPage';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { ApplicantsList } from './components/recruitment/ApplicantsList';
import { ApplicationPipeline } from './components/recruitment/ApplicationPipeline';
import { ConversationsView } from './components/conversations/ConversationsView';
import { AutomationView } from './components/automation/AutomationView';
import { CommunicationRulesView } from './components/automation/CommunicationRulesView';
import { AiWorkspace } from './components/ai/AiWorkspace';
import { KnowledgeBaseView } from './components/ai/KnowledgeBaseView';
import { AiConfigView } from './components/ai/AiConfigView';
import { IntegrationsView } from './components/infrastructure/IntegrationsView';
import { SystemHealthView } from './components/infrastructure/SystemHealthView';
import { SecurityAuditView } from './components/infrastructure/SecurityAuditView';
import { SettingsView } from './components/settings/SettingsView';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public-facing Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Authenticated-style Administrative Platform */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardOverview />} />
            <Route path="/applicants" element={<ApplicantsList />} />
            <Route path="/pipeline" element={<ApplicationPipeline />} />
            <Route path="/conversations" element={<ConversationsView />} />
            <Route path="/automation" element={<AutomationView />} />
            <Route path="/rules" element={<CommunicationRulesView />} />
            <Route path="/ai-workspace" element={<AiWorkspace />} />
            <Route path="/knowledge" element={<KnowledgeBaseView />} />
            <Route path="/ai-config" element={<AiConfigView />} />
            <Route path="/integrations" element={<IntegrationsView />} />
            <Route path="/health" element={<SystemHealthView />} />
            <Route path="/security" element={<SecurityAuditView />} />
            <Route path="/settings" element={<SettingsView />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
