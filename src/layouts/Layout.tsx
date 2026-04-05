import { Outlet } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"

export default function Layout() {
    return (
        <div className="min-h-[110vh] flex flex-col">
            <Header />
            <main className=" flex flex-col flex-1 items-center justify-center w-full px-6">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}
