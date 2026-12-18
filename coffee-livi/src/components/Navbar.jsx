import '../styles/Navbar.css'

function Navbar(){

    return (
        <header>
            <h1 className="logo">Coffee Livi</h1>

            <nav className='nav-links'>
                <li><a href="#">Início</a></li>
                <li><a href="#">Menu</a></li>
                <li><a href="#">Sobre Nós</a></li>
                <li><a href="#">Contato</a></li>
            </nav>
        </header>
    );
}

export default Navbar;