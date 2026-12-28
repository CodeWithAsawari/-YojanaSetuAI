import { useState } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import {
  AIAssistantPage,
  ApplicationsPage,
  DashboardPage,
  DocumentsPage,
  EligibilityPage,
  LandingPage,
  NotFoundPage,
  ProfilePage,
  SchemeDetailPage,
  SchemesPage,
} from "./pages/Pages.jsx";
import "./App.css";

function AppRoutes() {
  const [profile, setProfile] = useState({});
  const [documents, setDocuments] = useState({});
  const [activity, setActivity] = useState([]);
  const [messages, setMessages] = useState([]);

  const addActivity = (label) => {
    setActivity((current) => [
      { label, time: new Date().toISOString() },
      ...current,
    ]);
  };

  const context = {
    profile,
    setProfile,
    documents,
    setDocuments,
    activity,
    addActivity,
    messages,
    setMessages,
  };

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<AppLayout context={context} />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/schemes" element={<SchemesPage />} />
        <Route path="/schemes/:schemeId" element={<SchemeDetailPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/eligibility" element={<EligibilityPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/applications" element={<ApplicationsPage />} />
        <Route path="/assistant" element={<AIAssistantPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
