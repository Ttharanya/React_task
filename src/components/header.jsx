import '../index.css';

function Header() {

    return (
        <>
            <nav className="navbar">
                <div className="logo-container">
                    <img
                        src="/public/1.svg"
                        alt="Logo"/>
                </div>
                <div className="search-bar">
                    <ul>

                        <li className="input-box"><i style={{ padding: "10px" }} class="fas fa-search"></i><input type="text" /></li>
                        <li class="rounded-circle"><img src="/public/1.jpg"></img></li>
                    </ul>
                </div>
            </nav>
        </>
    )
}

export default Header;