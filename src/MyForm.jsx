import { useState } from 'react';
import './App.css'
import Modal from './Modal';
import MyInput from './MyInput';
import { LoanInputContext } from './contexts/LoanInputContext';
import { useContext } from 'react';
import { UserContext } from './contexts/UserContext';

export default function MyForm() {
  const userData = useContext(UserContext)
  const [formInputs, setFormInput] = useState({
    name: userData.name,
    phone: '',
    age: '',
    isEmployee: false,
    salary: ''
  })
  const isDisabled =
    formInputs.name.trim() === '' || formInputs.phone.trim() === '' || formInputs.age.trim() === '' || formInputs.salary === '';

  const [showModal, setShowModal] = useState(false)
  const [errorMsg, setErrorMsg] = useState(null)

  function handleNameInputChange(value) {
    setFormInput({ ...formInputs, name: value })
  }
  function handlePhoneInputChange(value) {
    setFormInput({ ...formInputs, phone: value })
  }
  function handleAgeInputChange(value) {
    setFormInput({ ...formInputs, age: value })
  }


  return (
    <div className="center" style={{ minHeight: '100vh' }} onClick={() => {
      if (showModal == true) {
        setShowModal(false)
      }
    }}>
    <h1>Hello {userData.name}</h1>
      <form className='center' onSubmit={(e) => {
        e.preventDefault();
        console.log(formInputs)
      }} style={{ width: "80%", backgroundColor: "purple", borderRadius: "10px", padding: '10px' }}>

        <h2 style={{ padding: "5px", margin: "10px" }}>Requesting A Loan</h2>

        <hr></hr>
        <LoanInputContext.Provider value={{
          title: 'name:',
          type: 'text',
          value: formInputs.name,
          handleChange: handleNameInputChange
        }}>
          <MyInput />
        </LoanInputContext.Provider>
        {/* <MyInput title='name' type='text' value={formInputs.name} handleChange={handleNameInputChange} /> */}
        {/* <label>Name</label><br /> */}
        {/* <input type="text" value={formInputs.name} onChange={(e) => { */}
        {/*   setFormInput({ ...formInputs, name: e.target.value }) */}
        {/* }} /> */}
        <br />
        <LoanInputContext.Provider value={{
          title: 'Phone Number::',
          type: 'number',
          value: formInputs.phone,
          handleChange: handlePhoneInputChange
        }}>
          <MyInput />
        </LoanInputContext.Provider>
        {/* <MyInput title='Phone Number' type='number' value={formInputs.phone} handleChange={handlePhoneInputChange} /> */}
        {/**/}
        {/* <label>Phone Number</label><br /> */}
        {/* <input type="number" value={formInputs.number} onChange={(e) => { */}
        {/*   setFormInput({ ...formInputs, phone: e.target.value }) */}
        {/* }} /> */}

        <br />
        <LoanInputContext.Provider value={{
          title: 'Age:',
          type: 'number',
          value: formInputs.age,
          handleChange: handleAgeInputChange
        }}>
          <MyInput />
        </LoanInputContext.Provider>
        {/* <MyInput title='Age' type='number' value={formInputs.age} handleChange={handleAgeInputChange} /> */}
        {/**/}
        {/* <label>Age</label><br /> */}
        {/* <input type="number" value={formInputs.age} onChange={(e) => { */}
        {/*   setFormInput({ ...formInputs, age: e.target.value }) */}
        {/* }} /> */}

        <br />
        <label>Are You An Employee ?</label><br />
        <input type="checkbox" checked={formInputs.isEmployee} onChange={(e) => {
          setFormInput({ ...formInputs, isEmployee: e.target.checked })
        }} />

        <br />
        <label>Salary</label><br />
        <select value={formInputs.salary} onChange={(e) => {
          setFormInput({ ...formInputs, salary: e.target.value })
        }}>
          <option>...</option>
          <option>1200</option>
          <option>3000</option>
          <option>10000</option>

        </select>

        <br />
        <button className='btnSubmit' disabled={isDisabled} onClick={() => {
          const { age, phone } = formInputs
          if (age < 10 || age > 90) {
            setErrorMsg("Invalid Age.")
          } else if (phone.length < 10 || phone.length > 12) {
            setErrorMsg('Invalid Phone Number.')
          }
          setShowModal(true)
        }}>Submit</button>

        {showModal && <Modal errorMsg={errorMsg} />}
      </form>
    </div>
  )
}
