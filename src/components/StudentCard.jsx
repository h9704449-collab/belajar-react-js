function StudentCard({ name, grade, role }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Class {grade}</p>
      <p>{role}</p>
    </div>
  );
}

export default StudentCard;
// function StudentCard({name, grade, role}) {
//     <div>
//       <h2>{name}</h2>
//       <p>Class{grade}</p>
//       <p>{role}</p>
//     </div>
//   );
// }

// export default StudentCard;