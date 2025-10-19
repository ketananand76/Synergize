
import React, { useState, useCallback } from 'react';
import { Project, RoleType } from './types';
import { INITIAL_PROJECTS } from './constants';
import Header from './components/Header';
import ProjectCard from './components/ProjectCard';
import ProjectDetails from './components/ProjectDetails';
import CreateProject from './components/CreateProject';

type View = 'list' | 'details' | 'create';

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentView, setCurrentView] = useState<View>('list');

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    setCurrentView('details');
  };

  const handleBackToList = () => {
    setSelectedProject(null);
    setCurrentView('list');
  };

  const handleNavigateToCreate = () => {
    setCurrentView('create');
  };
  
  const handleAddProject = (newProject: Omit<Project, 'id' | 'team'>) => {
    const projectToAdd: Project = {
      ...newProject,
      id: `proj-${Date.now()}`,
      team: [],
    };
    setProjects(prevProjects => [projectToAdd, ...prevProjects]);
    setCurrentView('list');
  };

  const handleJoinTeam = useCallback((projectId: string, role: RoleType) => {
    setProjects(prevProjects =>
      prevProjects.map(p => {
        if (p.id === projectId) {
          const newTeamMember = {
            id: `mem-${Date.now()}`,
            name: `Freelancer #${p.team.length + 1}`,
            role,
          };
          const updatedTeam = [...p.team, newTeamMember];
          const updatedProject = { ...p, team: updatedTeam };
          
          if (selectedProject?.id === projectId) {
            setSelectedProject(updatedProject);
          }

          return updatedProject;
        }
        return p;
      })
    );
  }, [selectedProject]);

  const renderContent = () => {
    switch (currentView) {
      case 'details':
        return selectedProject && (
          <ProjectDetails 
            project={selectedProject} 
            onJoin={handleJoinTeam} 
            onBack={handleBackToList} 
          />
        );
      case 'create':
        return <CreateProject onAddProject={handleAddProject} onBack={handleBackToList} />;
      case 'list':
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} onSelect={handleSelectProject} />
            ))}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-base-100 text-text-primary font-sans">
      <Header onNavigateCreate={handleNavigateToCreate} onNavigateHome={handleBackToList} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
