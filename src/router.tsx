import { Route, Routes, BrowserRouter } from "react-router-dom"
import IndexPage from "./views/IndexPage"
import Layout from "./layouts/Layout"
import CatsPage from "./views/CatsPage"
import AdvicePage from "./views/AdvicePage"

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<IndexPage />} />
                    <Route path="/cats" element={<CatsPage />} />
                    <Route path="/advice" element={<AdvicePage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}