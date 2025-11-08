import React, { useState } from 'react';

function AddProjectForm({ onAddProject }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    function handleSubmit(e){
        e.preventDefault();
        if (!title.trim()) return;

        const newProject = {
            id: crypto.randomUUID(),
            title: title,
            description: description
        };
        onAddProject(newProject);

        setTitle("");
        setDescription("");
    }
    return(
        <form onSubmit={handleSubmit}>
            <div>
                <label>Title</label>
                <input className='input' value={title} onChange={(e) => setTitle(e.target.value)}></input>
            </div>
            <div>
                <label>Description</label>
                <input className='input' value={description} onChange={(e) => setDescription(e.target.value)}></input>
            </div>
            <button className='button' type="submit">Add</button>
        </form>
    )
}
export default AddProjectForm;