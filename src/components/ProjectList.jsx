import React from 'react';
import Projects from './Projects';

function ProjectList({ data }) {
    return(
        <div>
            {data.map((project)=>(
                <Projects key={project.id} data={project} />
            ))}
        </div>
    )
}
export default ProjectList;