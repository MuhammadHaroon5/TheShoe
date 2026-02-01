import Cart from "./Allcomponents/Cart";
import Main from "./Allcomponents/Main";
import { CartProvider } from "react-use-cart";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <CartProvider>
          <div className="overflow-hidden">
            {/* <Navbar /> */}
            <Routes>
              <Route index element={<Main />} />
              <Route exact path="/Main" element={<Main />} />
              <Route exact path="/Cart" element={<Cart />} />
            </Routes>
          </div>
        </CartProvider>
      </BrowserRouter>
    </>
  );
};

export default App;
