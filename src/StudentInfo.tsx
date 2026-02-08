import './App.css'
import Button from './Button'

type StudentProps = {
  id: number
  name: string
  course: string
  subjects: string[]
  onDelete: (id: number) => void
}

function StudentInfo({ id, name, course, subjects, onDelete }: StudentProps) {
  return (
    <div className="card">
      <h1 className="title">Student Information</h1>

      <div className="content">
        <p><span>Name:</span> {name}</p>
        <p><span>Course:</span> {course}</p>

        <p><span>Subjects:</span></p>
        <ul>
          {subjects.map((subject, index) => (
            <li key={index}>{subject}</li>
          ))}
        </ul>

        <Button label="Save" onClick={() => alert('Saved')} />
        <Button
          label="Delete"
          onClick={() => onDelete(id)}
        />
      </div>
    </div>
  )
}

export default StudentInfo
