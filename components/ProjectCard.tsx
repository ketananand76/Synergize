
import React from 'react';
import { Project, Role } from '../types';
import { DesignerIcon, DeveloperIcon, MarketerIcon } from './IconComponents';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

const RoleIcons: React.FC<{ roles: Role[] }> = ({ roles }) => {
  return (
    <div className="flex items-center space-x-4">
      {roles.map((role, index) => (
        <div key={index} className="flex items-center space-x-1 text-sm text-text-secondary">
          {role.type === 'Designer' && <DesignerIcon className="w-5 h-5 text-pink-400" />}
          {role.type === 'Developer' && <DeveloperIcon className="w-5 h-5 text-sky-400" />}
          {role.type === 'Marketer' && <MarketerIcon className="w-5 h-5 text-emerald-400" />}
          <span>x {role.count}</span>
        </div>
      ))}
    </div>
  );
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <div className="bg-base-200 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="p-6 flex-grow">
        <h3 className="text-xl font-bold text-text-primary mb-2">{project.title}</h3>
        <p className="text-text-secondary text-sm line-clamp-3 mb-4">
          {project.description}
        </p>
      </div>
      <div className="px-6 py-4 bg-base-300/50">
        <div className="flex justify-between items-center">
          <RoleIcons roles={project.roles} />
          <div className="text-lg font-semibold text-emerald-400">
            ${project.budget.toLocaleString()}
          </div>
        </div>
        <button
          onClick={() => onSelect(project)}
          className="mt-4 w-full bg-brand-primary text-white font-semibold py-2 rounded-lg hover:bg-brand-secondary transition-colors duration-300"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
