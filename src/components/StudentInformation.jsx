function StudentInformation({ name, grade, role }) {
  return (
    <div className="student-info">
      <h2>{name}</h2>
      <p>Grade: {grade}</p>
      <p>Role: {role}</p>
    </div>
  )
}  

export default StudentInformation;
// function StudentInformation() {
//     const name = "ujang siregan"
//     const studentClass = "x1 rumbel 1"
//     return (
//         <div className="student-info">
//             <h2>{name}</h2>
//             <p>{studentClass}</p>
//         </div>
//     )

// }

// export default StudentInformation;