import './App.css'
export default function Modal({ errorMsg = null }) {
  return (
    <div id='modal'>
      <div id='modal-content'>

        <h1 style={{ color: errorMsg ? 'red' : 'green', fontSize: '16px', letterSpacing: '.5px' }}>
          {errorMsg ? errorMsg : 'Your Form Has Been Submitted Successfully'}</h1>
      </div>
    </div>
  )
}
