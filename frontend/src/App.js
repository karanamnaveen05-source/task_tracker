import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TaskBoardPage from './pages/TaskBoardPage';
import UserPage from './pages/UserPage';
import ProjectPage from './pages/ProjectPage';
import LoginPage from './pages/LoginPage';
import { useState } from 'react';

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));

  return (
    <Router>
      <Routes>

        {loggedIn ? <Route path="/tasks" element={<TaskBoardPage />} /> : <Route path="/" element={<LoginPage onLogin={() => setLoggedIn(true)} />} />}
        <Route path="/tasks" element={<TaskBoardPage />} />
        <Route path="/users" element={<UserPage />} />
        <Route path="/projects" element={<ProjectPage />} />
        <Route path="/members" element={<ProjectPage />} />
      </Routes>
    </Router>
  );
}

export default App;
