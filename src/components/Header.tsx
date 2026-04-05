import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="bg-teal-950 w-full flex flex-col md:flex-row md:justify-between py-4 md:px-10 items-center gap-5 md:gap-0">
            <Link to="/" className=" bg-white rounded-lg hover:shadow-[0_0_20px] hover:shadow-teal-500 transition-shadow duration-300">
                <img src="logo.png" alt="Logo Img" height={80} width={80} className=" rounded-xl" />
            </Link>

            <div className="flex flex-col justify-between items-center md:justify-center w-full md:w-fit px-8 md:px-0">
                <nav className="flex w-full md:w-fit justify-between gap-6 text-xl">
                    <div className="bg-teal-700 px-4 py-2 rounded text-white cursor-pointer transition-colors hover:bg-teal-900">
                        <Link to="/cats">Cat Facts</Link>
                    </div>
                    <div className="bg-teal-700 px-4 py-2 rounded text-white cursor-pointer transition-colors hover:bg-teal-900">
                        <Link to="/advice">Advice</Link>
                    </div>
                </nav>
            </div>
        </header>
    )
}