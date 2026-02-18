import { useState, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { getMockQuestionSet } from './data/constants';

import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import AlertModal from './components/AlertModal';

import DashboardView from './views/DashboardView';
import ProgressView from './views/ProgressView';
import AptitudeView from './views/AptitudeView';
import CodingView from './views/CodingView';
import VerbalView from './views/VerbalView';
import MockView from './views/MockView';
import MockInterviewActiveView from './views/MockInterviewActiveView';
import MockSummaryView from './views/MockSummaryView';
import CommunityView from './views/CommunityView';
import ProfileView from './views/ProfileView';
import ResumeView from './views/ResumeView';
import ResumeEditorView from './views/ResumeEditorView';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [alertState, setAlertState] = useState(null); // { title, message }

  // Mock interview state
  const [mockType, setMockType] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [mockResponses, setMockResponses] = useState([]);

  const alertBox = useCallback((title, message) => {
    setAlertState({ title, message });
  }, []);

  const handleSetView = useCallback((view) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentView(view);
  }, []);

  const handleStartMock = useCallback((type) => {
    if (!isAuthenticated) {
      alertBox("Authentication Required", "Please log in or sign up to start a mock interview session.");
      return;
    }
    const questionSet = getMockQuestionSet(type);
    if (questionSet.length === 0) {
      alertBox("Content Missing", `No ${type} questions found. Please check back later.`);
      return;
    }
    setMockType(type);
    setCurrentQuestionIndex(0);
    setMockResponses([]);
    handleSetView('mock-interview-active');
  }, [isAuthenticated, alertBox, handleSetView]);

  const handleMockSubmitResponse = useCallback((responseData) => {
    const updatedResponses = [...mockResponses, responseData];
    setMockResponses(updatedResponses);

    const questionSet = getMockQuestionSet(mockType);
    const isLast = currentQuestionIndex === questionSet.length - 1;

    if (isLast) {
      alertBox("Mock Interview Complete!", `Congratulations! You have completed the ${mockType} mock interview. Navigating to the summary.`);
      setTimeout(() => handleSetView('mock-summary'), 2000);
    } else {
      alertBox("Question Complete", "Your response and non-verbal cues have been analyzed. Starting the next question now.");
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
        handleSetView('mock-interview-active');
      }, 1500);
    }
  }, [mockResponses, mockType, currentQuestionIndex, alertBox, handleSetView]);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView onSetView={handleSetView} />;
      case 'progress':
        return <ProgressView onSetView={handleSetView} />;
      case 'aptitude':
        return <AptitudeView alertBox={alertBox} />;
      case 'coding':
        return <CodingView alertBox={alertBox} />;
      case 'verbal':
        return <VerbalView alertBox={alertBox} />;
      case 'mock':
        return <MockView onStartMock={handleStartMock} />;
      case 'mock-interview-active':
        return (
          <MockInterviewActiveView
            mockType={mockType}
            currentQuestionIndex={currentQuestionIndex}
            onSubmitResponse={handleMockSubmitResponse}
            onEndInterview={() => handleSetView('mock')}
            alertBox={alertBox}
          />
        );
      case 'mock-summary':
        return (
          <MockSummaryView
            mockResponses={mockResponses}
            onBack={() => handleSetView('mock')}
          />
        );
      case 'community':
        return <CommunityView />;
      case 'profile-summary':
        return <ProfileView onSetView={handleSetView} />;
      case 'resume':
        return <ResumeView onSetView={handleSetView} />;
      case 'resume-editor':
        return <ResumeEditorView onSetView={handleSetView} alertBox={alertBox} />;
      default:
        return (
          <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: '#ef4444' }}>
            404: Page Not Found
          </h1>
        );
    }
  };

  return (
    <>
      <Navbar
        currentView={currentView}
        onSetView={handleSetView}
        onShowAuth={() => setShowAuthModal(true)}
      />

      <main
        id="app-content"
        className="content-container"
        style={{ maxWidth: '80rem', margin: '0 auto', padding: '2rem 1rem' }}
      >
        {renderView()}
      </main>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}

      {/* Alert Modal */}
      {alertState && (
        <AlertModal
          title={alertState.title}
          message={alertState.message}
          onClose={() => setAlertState(null)}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
