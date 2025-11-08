import React from 'react';

function Projects({ data }) {
    return(
        <div className='item'>
            <div className="thumb">×</div>
            <h2>{data.title}</h2>
            <h4>{data.description}</h4>
        </div>
    )
}
export default Projects;