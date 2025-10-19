
import React, { useState } from 'react';
import { generateProjectDetails } from '../services/geminiService';
import { Project } from '../types';
import { ArrowLeftIcon, SparklesIcon } from './IconComponents';
import Spinner from './Spinner';

interface CreateProjectProps {
  onAddProject: (newProject: Omit<Project, 'id' | 'team'>) => void;
  onBack: () => void;
}

const CreateProject: React.FC<CreateProjectProps> = ({ onAddProject, onBack }) => {
  const [prompt, setPrompt] = useState('');
  const [generatedProject, setGeneratedProject] = useState<Omit<Project, 'id' | 'team'> | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a project idea.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedProject(null);
    try {
      const projectDetails = await generateProjectDetails(prompt);
      setGeneratedProject(projectDetails);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePublish = () => {
    if (generatedProject) {
      onAddProject(generatedProject);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
       <button onClick={onBack} className="flex items-center space-x-2 mb-6 text-brand-primary hover:text-brand-secondary transition-colors">
        <ArrowLeftIcon className="w-5 h-5"/>
        <span>Back to Projects</span>
      </button>

      <div className="bg-base-200 p-8 rounded-xl shadow-2xl">
        <h2 className="text-3xl font-bold mb-2">Create a New Project with AI</h2>
        <p className="text-text-secondary mb-6">Describe your project idea, and our AI will generate a detailed plan, budget, and role requirements.</p>

        <div className="space-y-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'A mobile app that helps users find and book local dog walkers'"
            className="w-full h-32 p-3 bg-base-300 rounded-md focus:ring-2 focus:ring-brand-primary focus:outline-none transition"
            disabled={isLoading}
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-brand-primary text-white font-semibold py-3 rounded-lg hover:bg-brand-secondary transition-colors duration-300 disabled:bg-base-300 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Spinner />
                Generating...
              </>
            ) : (
              <>
                <SparklesIcon className="w-5 h-5" />
                Generate Project Plan
              </>
            )}
          </button>
        </div>

        {error && <div className="mt-4 text-red-400 bg-red-900/50 p-3 rounded-md">{error}</div>}
      </div>
      
      {generatedProject && (
        <div className="mt-8 bg-base-200 p-8 rounded-xl shadow-2xl animate-fade-in">
          <h3 className="text-2xl font-bold mb-4">Generated Project Preview</h3>
          <div className="space-y-4">
            <h4 className="text-xl font-semibold">{generatedProject.title}</h4>
            <p className="text-text-secondary">{generatedProject.description}</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full font-medium">Budget: ${generatedProject.budget.toLocaleString()}</span>
              {generatedProject.roles.map(r => 
                <span key={r.type} className="bg-sky-500/20 text-sky-300 px-3 py-1 rounded-full font-medium">{r.type}: {r.count}</span>
              )}
            </div>
            <button
              onClick={handlePublish}
              className="w-full bg-emerald-600 text-white font-semibold py-3 rounded-lg hover:bg-emerald-700 transition-colors duration-300"
            >
              Publish Project
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateProject;
