import './App.css'
import { useContext } from 'react'
import { LoanInputContext } from './contexts/LoanInputContext'
import { UserContext } from './contexts/UserContext'
// export default function MyInput({ title, type, value, handleChange }) {
export default function MyInput(){
  const inputContext = useContext(LoanInputContext)
  const userData = useContext(UserContext)
  return (
    <>
      <label>{userData.name} {inputContext.title}</label><br />
      <input type={inputContext.type} value={inputContext.value} onChange={(e) => {
        inputContext.handleChange(e.target.value)
      }} />
    </>
  )
}
