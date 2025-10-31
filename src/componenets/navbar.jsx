import { Link } from "react-router-dom";

let NavBar = () => {
    return (
        <nav>
            <div className="container">
                <div className="cursor-pointer flex justify-between items-center bg-amber-400 p-4 rounded-lg w-[70%] m-auto mt-4">
                    <h1 className="text-2xl font-bold  text-white ">MyApp</h1>
                    <ul className="flex gap-6 items-center underline text-base text-amber-50 ">
                        <Link to="/">Home</Link>
                        <Link to="/login">Login</Link>
                        <Link to="/Cart">Cart</Link>
                    </ul>
                </div>

            </div>
        </nav>
    )
}
export default NavBar;