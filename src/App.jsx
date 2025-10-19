import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Nav } from './components/Nav/Nav'
import { ItemListContainer } from './components/ItemListContainer/ItemListContainer'
import { ItemsDetailContainer } from './components/ItemDetailContainer/ItemDetailContainer'
import { CartProvider } from './context/CartContext/CartProvider'
import { About } from './components/about/About'
import { Contact } from './components/contact/Contact'
import { Footer } from './components/footer/Footer'

function App() {

  return (
    <>
      <BrowserRouter>
      <CartProvider>
        <Nav />
        <Routes>
          <Route path='/' element={<><ItemListContainer /> <About /> </>}/>
          <Route path='/detail/:id' element={<ItemsDetailContainer />}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/products' element={<ItemListContainer/>}/>
        </Routes>
        <Footer />
      </CartProvider> 
      </BrowserRouter>

    </>
  )
}

export default App
