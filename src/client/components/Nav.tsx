import { Link } from "react-router-dom"

function Nav() {
    return (
        <nav className="flex w-full items-center justify-between px-5 py-4">
            <Link to="/" className="font-mono text-sm font-semibold tracking-tight">
                Pierce Clinger
            </Link>
            <div className="flex gap-5 text-sm">
                <Link to="/" className="hover:underline">
                    Home
                </Link>
                <Link to="/blog" className="hover:underline">
                    Blog
                </Link>
            </div>
        </nav>
    )
}

export default Nav
