import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Project, RoleType, TeamMember } from '../types';
import { DesignerIcon, DeveloperIcon, MarketerIcon, ArrowLeftIcon } from './IconComponents';

interface ProjectDetailsProps {
  project: Project;
  onJoin: (projectId: string, role: RoleType) => void;
  onBack: () => void;
}

// FIX: Updated ROLE_DETAILS to include colorClass for Tailwind styling and made icon's className optional.
const ROLE_DETAILS: { [key in RoleType]: { color: string; colorClass: string; icon: React.FC<{className?: string}> } } = {
  'Designer': { color: '#fb7185', colorClass: 'text-pink-400', icon: DesignerIcon },
  'Developer': { color: '#38bdf8', colorClass: 'text-sky-400', icon: DeveloperIcon },
  'Marketer': { color: '#34d399', colorClass: 'text-emerald-400', icon: MarketerIcon },
};

const RevenueChart: React.FC<{ data: Project['revenueSplit'] }> = ({ data }) => {
  return (
    <div className="w-full h-64 bg-base-300/50 p-4 rounded-lg">
       <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="role" width={80} stroke="#d1d5db" />
          <Tooltip
            cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
            contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
          />
          <Legend />
          <Bar dataKey="percentage" name="Revenue Share (%)" fill="#8884d8" barSize={30}>
            {data.map((entry) => (
              <Cell key={`cell-${entry.role}`} fill={ROLE_DETAILS[entry.role].color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

const TeamSection: React.FC<{ project: Project; onJoin: (projectId: string, role: RoleType) => void }> = ({ project, onJoin }) => {
  return (
    <div>
      <h3 className="text-xl font-bold mb-4">Team Composition</h3>
      <div className="space-y-4">
        {project.roles.map(roleInfo => {
          const membersInRole = project.team.filter(m => m.role === roleInfo.type);
          const spotsLeft = roleInfo.count - membersInRole.length;
          const RoleIcon = ROLE_DETAILS[roleInfo.type].icon;

          return (
            <div key={roleInfo.type} className="bg-base-200 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center space-x-2">
                  {/* FIX: Replaced inline style with Tailwind class for consistency and to fix type error. */}
                  <RoleIcon className={`w-6 h-6 ${ROLE_DETAILS[roleInfo.type].colorClass}`} />
                  <span className="font-semibold">{roleInfo.type}s</span>
                </div>
                <span className="text-sm text-text-secondary">{membersInRole.length} / {roleInfo.count} filled</span>
              </div>
              <div className="pl-8 space-y-2">
                {membersInRole.map(member => (
                  <div key={member.id} className="text-text-primary">{member.name}</div>
                ))}
                {spotsLeft > 0 && Array.from({ length: spotsLeft }).map((_, i) => (
                  <div key={`open-${i}`} className="flex items-center justify-between">
                    <span className="text-text-secondary italic">Open Position</span>
                    <button 
                      onClick={() => onJoin(project.id, roleInfo.type)}
                      className="px-3 py-1 bg-brand-primary text-sm text-white font-semibold rounded-md hover:bg-brand-secondary transition-colors"
                    >
                      Join Team
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ project, onJoin, onBack }) => {
  return (
    <div className="animate-fade-in">
      <button onClick={onBack} className="flex items-center space-x-2 mb-6 text-brand-primary hover:text-brand-secondary transition-colors">
        <ArrowLeftIcon className="w-5 h-5"/>
        <span>Back to Projects</span>
      </button>

      <div className="bg-base-200 rounded-xl shadow-2xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row justify-between md:items-center mb-6">
            <h1 className="text-3xl font-extrabold text-text-primary mb-2 md:mb-0">{project.title}</h1>
            <div className="text-2xl font-bold text-emerald-400 bg-base-300 px-4 py-2 rounded-lg">
                Budget: ${project.budget.toLocaleString()}
            </div>
        </div>

        <p className="text-text-secondary mb-8 leading-relaxed">{project.description}</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
                <h3 className="text-xl font-bold mb-4">Simulated Smart Contract: Revenue Split</h3>
                <RevenueChart data={project.revenueSplit} />
            </div>
            <TeamSection project={project} onJoin={onJoin} />
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;