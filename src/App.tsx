import './App.scss'
import Dropdown from './components/dropdown/Dropdown'
import DropdownUl from './components/dropdownusingul/DropDownUl'



function App() {
  //const [options  , setOptions] = useState(0)
  const exampleOptions = [
    { id: 1, label: 'Option 1 🍎', value: 'option1' },
    { id: 2, label: 'Option 2 🍌', value: 'option2' },
    { id: 3, label: 'Option 3 🍇', value: 'option3' },
  ]
  return (
    <>
    <div className='main-container'>
      <h2 className='tips'>Reusable Dropdown component using Select Element (Limited but Standard)</h2>
      <Dropdown defaultOptions={exampleOptions} />
      <h2 className='tips'>Reusable Dropdown component using UL Element (More similar to required design)</h2>
      <DropdownUl defaultOptions={exampleOptions} />
    </div>
    <footer className='footer'>
      <p>Made with ❤️ by Sohrab Kheirkhah</p>
      </footer>
    </>
  )
}

export default App

//Developer : Sohrab Kheirkhah
