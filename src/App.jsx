
import { useState } from 'react'
import './App.css'
import Banner from './components/Banner'
import Models from './components/Models'
import NavBar from './components/NavBar'
import State from './components/State'
import Cart from './components/Cart'
import Dummy from './components/dummy'
import Footer from './components/Footer'

const getModels = async () => {
  const res = await fetch("/data.json")
  return res.json()
}

const modelPromise = getModels()

function App() {
  const [selectedTab, setSeletedTab] = useState("Products")
  const [carts, setCarts] = useState([])
  console.log(carts);


  return (
    <>
      <NavBar carts={carts} />
      <Banner />
      <State />
      <div className="flex justify-center mt-8">
        <div className="flex justify-center mt-8">
          <div className="tabs tabs-box bg-base-200 rounded-full p-1 shadow-lg">

            <input
              type="radio"
              name="tabs"
              className="tab rounded-full px-5 text-sm font-bold
              checked:bg-linear-to-r checked:from-[#4F39F6] checked:to-[#9514FA]
            checked:text-white border-none"
              aria-label="Products"
              defaultChecked
              onClick={() => setSeletedTab("Products")}

            />

            <input
              type="radio"
              name="tabs"
              className="tab rounded-full px-5 text-sm font-bold
              checked:bg-linear-to-r checked:from-[#4F39F6] checked:to-[#9514FA]
            checked:text-white border-none"
              aria-label={`Cart (${carts.length})`}
              onClick={() => setSeletedTab("Cart")}
            />

          </div>
        </div>
      </div>
      {selectedTab === "Products" && <Models modelPromise={modelPromise} carts={carts} setCarts={setCarts} />}
      {selectedTab === "Cart" && <Cart carts={carts} setCarts={setCarts} />}
      <Dummy />
      <Footer />


    </>
  )
}

export default App