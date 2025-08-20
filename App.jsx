import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {

//const [products, error, loading] = customReactQuery('/api/products')
  
  const [products, setProducts] = useState([])
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const controller = new AbortController();
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(false);
        const response = await axios.get(`/api/products?search=${search}`, {
          signal: controller.signal
        });
        setProducts(response.data);
        setLoading(false);
      } catch (error) {
        if (axios.isCancel(error)) {
          console.log('Request canceled', error.message);
          return;
        }
        setError(true);
        setLoading(false);
      }
    };
    fetchProducts();
    // cleanup code
    return () => {
      controller.abort();
    };
  }, [search]);



  
  // if (error) {
  //   return <h1> Something went wrong</h1>
  // }

  // if (loading) {
  //   return <h1>Loading...</h1>
  // }

    return (
    <>
      <h1>Hello I am  doing intern in React</h1>
      <input type="text" placeholder="Search" 
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      
      />
      {loading && (<h1>Loading...</h1>)}
      {error && (<h1>Products Result</h1>)}
      <h2>Number of Products are: {products.length}</h2>
    </>
  )
}

export default App


