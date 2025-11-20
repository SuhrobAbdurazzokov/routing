import { Route, Routes } from "react-router-dom";
import { Home } from "./pages/home";
import { About } from "./pages/about";
import { Contact } from "./pages/contact";
import { Blog } from "./pages/blog";
import { MainLayout } from "./layout/main-layout";
import { Detail } from "./pages/detail";

function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="blog" element={<Blog />} />
                    <Route path="detail/:id" element={<Detail />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;
