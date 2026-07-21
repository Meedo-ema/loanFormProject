import './App.css'
import MyForm from './MyForm'
import { UserContext } from './contexts/UserContext'


function App() {

  return (
    <>
      <UserContext.Provider value={{ userName: 'medo', name: 'mohamed', email: 'meo@gmail.com' }}>
        <MyForm />
      </ UserContext.Provider>
    </>
  )
}

export default App
