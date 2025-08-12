// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProfileView from './pages/ProfileView';
import PrivateRoute from './components/PrivateRoute';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/profile/:userId" element={<ProfileView />} />
          <Route path="/me" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        </Routes>
      </main>
    </div>
  );
}






// import React, { useState } from 'react';
// import './App.css';

// function App() {
//   const [profile, setProfile] = useState({
//     name: '',
//     email: '',
//     skills: '',
//     github: '',
//     projects: [{ title: '', description: '' }]
//   });

//   const [submittedProfile, setSubmittedProfile] = useState(null);

//   const handleChange = (e) => {
//     setProfile({ ...profile, [e.target.name]: e.target.value });
//   };

//   const handleProjectChange = (index, field, value) => {
//     const newProjects = [...profile.projects];
//     newProjects[index][field] = value;
//     setProfile({ ...profile, projects: newProjects });
//   };

//   const addProject = () => {
//     setProfile({
//       ...profile,
//       projects: [...profile.projects, { title: '', description: '' }]
//     });
//   };

//   const removeProject = (index) => {
//     const newProjects = profile.projects.filter((_, i) => i !== index);
//     setProfile({ ...profile, projects: newProjects });
//   };

//   const handleSubmit = () => {
//     setSubmittedProfile(profile);
//   };

//   return (
//     <div className="container">
//       <div className="form-section">
//         <h2>Your Profile</h2>
//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           value={profile.name}
//           onChange={handleChange}
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={profile.email}
//           onChange={handleChange}
//         />
//         <input
//           type="text"
//           name="skills"
//           placeholder="Skills (comma separated)"
//           value={profile.skills}
//           onChange={handleChange}
//         />
//         <input
//           type="text"
//           name="github"
//           placeholder="GitHub Link"
//           value={profile.github}
//           onChange={handleChange}
//         />

//         <h3>Projects</h3>
//         {profile.projects.map((project, index) => (
//           <div key={index}>
//             <input
//               type="text"
//               placeholder="Title"
//               value={project.title}
//               onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
//             />
//             <input
//               type="text"
//               placeholder="Description"
//               value={project.description}
//               onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
//             />
//             <button onClick={() => removeProject(index)}>Remove</button>
//           </div>
//         ))}
//         <button onClick={addProject}>+ Add Project</button>
//         <br />
//         <button className="create-button" onClick={handleSubmit}>Create Profile</button>
//       </div>

//       <div className="preview-section">
//         <h2>Preview</h2>
//         {submittedProfile ? (
//           <div>
//             <p><strong>Name:</strong> {submittedProfile.name}</p>
//             <p><strong>Email:</strong> {submittedProfile.email}</p>
//             <p><strong>Skills:</strong> {submittedProfile.skills}</p>
//             <p><strong>GitHub:</strong> {submittedProfile.github}</p>
//             <h4>Projects:</h4>
//             <ul>
//               {submittedProfile.projects.map((proj, idx) => (
//                 <li key={idx}>
//                   <strong>{proj.title}</strong>: {proj.description}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ) : (
//           <p>No profile yet</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;
