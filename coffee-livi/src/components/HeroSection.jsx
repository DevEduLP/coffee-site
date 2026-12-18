import '../styles/HeroSection.css'

function HeroSection() {
    return (
        <section className='hero'>
            <div className='hero-content'>
                <p className='hero-text'>Comece a sua manhã com</p>
                <h1 className="hero-title">Café</h1>
                <p className='hero-text'>Nada melhor do que começar o dia com uma xícara de café. Descubra os melhores sabores que você já provou. Oferecemos sempre o melhor para os nossos clientes.</p>
                <button className="btn">Pedir agora</button>
            </div>
        </section>
    )
}

export default HeroSection;