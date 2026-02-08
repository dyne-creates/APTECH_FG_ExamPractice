import { useState } from 'react'
import StudentInfo from './StudentInfo'
import AddStudentInfo from './AddStudent'
import './App.css'

type Student = {
  id: number
  name: string
  course: string
  subjects: string[]
}

function App() {
  const [students, setStudents] = useState<Student[]>([
    {
      id: 1,
      name: 'Dwayne Hinnong',
      course: 'BS in Information Technology',
      subjects: ['Web Development', 'Networking', 'Basic Troubleshooting']
    }
  ])

  const addStudent = (student: Omit<Student, 'id'>) => {
    setStudents(prev => [
      ...prev,
      { ...student, id: Date.now() }
    ])
  }

  const deleteStudent = (id: number) => {
    setStudents(prev => prev.filter(student => student.id !== id))
  }

  return (
    <div className='container'>
      {students.map(student => (
        <StudentInfo
          key={student.id}
          id={student.id}
          name={student.name}
          course={student.course}
          subjects={student.subjects}
          onDelete={deleteStudent}
        />
      ))}

      <AddStudentInfo onAddStudent={addStudent} />
    </div>
  )
}

export default App
