function SkillsBadge({ skills }) {
  return (
    <div className="skills-container">
      {skills.map((skill) => (
        <span key={skill} className="badge">{skill}</span>
      ))}
    </div>
  )
}
        
export default SkillsBadge;
// function SkillsBadge() {
//     return(
//         <div className="skill-container">
//             <span className="badge">HTML</span>
//             <span className="badge">CSS</span>
//             <span className="badge">JavaScript</span>
//             <span className="badge">React</span>
//         </div>
//     )
// }

// export default SkillsBadge;