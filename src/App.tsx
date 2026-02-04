
import { useEffect } from 'react'
import './App.css'
import axios from 'axios'


function App() {
  const handleApiCall = async () => {
    try {
      console.log('API Response:')
      const response = await axios.get('https://jsonplaceholder.typicode.com/todos')
      console.log(response.data)
    }
    catch (error) {
      console.error('Error during API call:', error)
    }

  }

  useEffect(() => {
    handleApiCall()
    console.log('App component mounted')
  }, [])




  return (
    <h1 >tttttt</h1>
  )
}

export default App
