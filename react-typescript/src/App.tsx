import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChaiCard from './components/ChaiCard'
import Counter from './components/Counter'
import OrderForm from './components/OrderForm'
import Card from './components/Card'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <Card title='Chai Aur Code' footer={<Footer />}>
        <span>This is children node</span>
      </Card>

      <ChaiCard name="Ginger Tea" price={199} />

      <Counter />

      <OrderForm onSubmit={(order) => {
        console.log(`Your order of ${order.name} of ${order.cups} is placed.`)
      }} />
      
    </>
  )
}

export default App
