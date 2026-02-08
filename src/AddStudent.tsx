import { useState } from 'react'
import './App.css'
import Button from './Button'

type Props = {
  onAddStudent: (student: {
    name: string
    course: string
    subjects: string[]
  }) => void
}

function AddStudentInfo({ onAddStudent }: Props) {
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [subject, setSubject] = useState('')

  const handleAdd = () => {
    if (!name || !course || !subject) return

    onAddStudent({
      name,
      course,
      subjects: subject.split(',').map(s => s.trim())
    })

    setName('')
    setCourse('')
    setSubject('')
  }

  return (
    <div className="add-card">
      <div className="add-card-content">
        <h1 className='title'>Add Student</h1>
        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          placeholder="Course"
          value={course}
          onChange={e => setCourse(e.target.value)}
        />

        <input
          placeholder="Subjects (comma separated)"
          value={subject}
          onChange={e => setSubject(e.target.value)}
        />

        <Button label="Add Student" onClick={handleAdd} />
      </div>
    </div>
  )
}

export default AddStudentInfo
