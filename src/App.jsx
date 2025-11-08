import React, { useState, useMemo } from 'react'
import Header from './components/Header';
import ProjectList from './components/ProjectList';
import projectData from '../projects-data';
import AddProjectForm from './components/AddProjectForm';
import Search from './components/Search';
import './App.css'

function App() {
  const [projects, setProjects] = useState(projectData);
  const [query, setQuery] = useState("");
  const [nextId, setNextId] = useState(4);

  function handleAddProject(newProject) {
    const projectWithId = { ...newProject, id: nextId };
    setProjects((prev) => [projectWithId, ...prev]);
    setNextId((prev) => prev + 1);
  }

  const filtered = useMemo(() => {
    if(!query) return projects;
    const needle = query.toLowerCase();
    return projects.filter((p) =>
      p.title?.toLowerCase().includes(needle)
    );
  }, [projects, query]);

  return (
    <>
      <Header />
    <main className="main">
      <section className="panel">
        <h2 className="form-title">Add Project</h2>
        <AddProjectForm onAddProject={handleAddProject} />
      </section>

      <section className="panel list-panel">
        <div className="list-header">
          <Search value={query} onChange={setQuery} />
        </div>
        <div className="list-body">
          <ProjectList data={filtered} />
        </div>
      </section>
    </main>
    </>
  )
}

export default App
