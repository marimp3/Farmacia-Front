import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ListaCategorias from "./components/categoria/listacategoria/ListaCategorias";
import Footer from "./components/footer/Footer";
import NavBar from "./components/navbar/NavBar";
import Home from "./pages/home/Home";

function App() {
    return (
        <>
            <ToastContainer />
            <BrowserRouter>
                <div className="flex">
                    <NavBar />
                    <div className="min-h-[90vh] flex-1">
                        <Routes>
                            <Route
                                path="/"
                                element={<Home />}
                            />
                            <Route
                                path="/categorias"
                                element={<ListaCategorias />}
                            />
                        </Routes>
                    </div>
                </div>
                <Footer />
            </BrowserRouter>
        </>
    );
}

export default App;
