export default function ComicsStore() {
  return (
    <div style={{ width: "900px", margin: "0 auto", fontFamily: "Arial, sans-serif" }}>
      <header style={{ background: "#1a1a2e", padding: "20px", color: "white" }}>
        <h1 style={{ fontSize: "36px", margin: "0 0 10px 0" }}>Epic Comics Store</h1>
        <nav>
          <a href="/" style={{ color: "#f39c12", marginRight: "20px", textDecoration: "none" }}>
            Inicio
          </a>
          <a href="/catalogo" style={{ color: "#f39c12", marginRight: "20px", textDecoration: "none" }}>
            Catálogo
          </a>
          <a href="/novedades" style={{ color: "#f39c12", marginRight: "20px", textDecoration: "none" }}>
            Novedades
          </a>
          <a href="/ofertas" style={{ color: "#f39c12", marginRight: "20px", textDecoration: "none" }}>
            Ofertas
          </a>
          <a href="/contacto" style={{ color: "#f39c12", textDecoration: "none" }}>
            Contacto
          </a>
        </nav>
      </header>

      <main style={{ padding: "30px 20px" }}>
        <section style={{ marginBottom: "40px" }}>
          <h2 style={{ fontSize: "28px", color: "#1a1a2e", marginBottom: "20px" }}>Bestsellers del Mes</h2>

          <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
            <div style={{ width: "280px" }}>
              <img
                src="/superhero-comic-book-cover.jpg"
                alt="The Amazing Spider-Man #850"
                style={{ width: "100%", border: "2px solid #ddd" }}
              />
              <h3 style={{ fontSize: "18px", margin: "10px 0 5px 0" }}>The Amazing Spider-Man #850</h3>
              <p style={{ margin: "0 0 10px 0", color: "#666" }}>$12.99</p>
              <button
                style={{
                  padding: "10px 20px",
                  background: "#f39c12",
                  border: "none",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                Agregar al Carrito
              </button>
            </div>

            <div style={{ width: "280px" }}>
              <img src="/comics/batman-detective-comics-1050.jpg" style={{ width: "100%", border: "2px solid #ddd" }} />
              <h3 style={{ fontSize: "18px", margin: "10px 0 5px 0" }}>Batman: Detective Comics #1050</h3>
              <p style={{ margin: "0 0 10px 0", color: "#666" }}>$14.99</p>
              <button
                style={{
                  padding: "10px 20px",
                  background: "#f39c12",
                  border: "none",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                Agregar al Carrito
              </button>
            </div>

            <div style={{ width: "280px" }}>
              <img
                src="/x-men-comic-book-cover.jpg"
                alt="X-Men #25 Anniversary Edition"
                style={{ width: "100%", border: "2px solid #ddd" }}
              />
              <h3 style={{ fontSize: "18px", margin: "10px 0 5px 0" }}>X-Men #25 Anniversary Edition</h3>
              <p style={{ margin: "0 0 10px 0", color: "#666" }}>$19.99</p>
              <button
                style={{
                  padding: "10px 20px",
                  background: "#f39c12",
                  border: "none",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                Agregar al Carrito
              </button>
            </div>
          </div>
        </section>

        <section style={{ background: "#f5f5f5", padding: "30px", marginBottom: "40px" }}>
          <h2 style={{ fontSize: "28px", color: "#1a1a2e", marginBottom: "20px" }}>Colecciones Especiales</h2>
          <div style={{ display: "flex", gap: "30px" }}>
            <div style={{ flex: 1 }}>
              <img
                src="/comic-books-collection-marvel.jpg"
                alt="Colección Marvel Legends"
                style={{ width: "100%", marginBottom: "15px" }}
              />
              <h3 style={{ fontSize: "22px", marginBottom: "10px" }}>Marvel Legends Collection</h3>
              <p style={{ lineHeight: "1.6", color: "#333" }}>
                Descubre nuestra exclusiva colección de Marvel con las historias más emblemáticas de tus héroes
                favoritos.
              </p>
              <a
                href="/colecciones/marvel-legends"
                style={{ color: "#f39c12", fontWeight: "bold", textDecoration: "none" }}
              >
                Ver Colección →
              </a>
            </div>
            <div style={{ flex: 1 }}>
              <img src="/dc-comics-justice-league.jpg" style={{ width: "100%", marginBottom: "15px" }} />
              <h3 style={{ fontSize: "22px", marginBottom: "10px" }}>DC Universe Classics</h3>
              <p style={{ lineHeight: "1.6", color: "#333" }}>
                Las mejores sagas de DC Comics reunidas en una colección imprescindible para cualquier fanático.
              </p>
              <a
                href="/colecciones/dc-classics"
                style={{ color: "#f39c12", fontWeight: "bold", textDecoration: "none" }}
              >
                Ver Colección →
              </a>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: "40px" }}>
          <h2 style={{ fontSize: "28px", color: "#1a1a2e", marginBottom: "20px" }}>Categorías Populares</h2>
          <div style={{ display: "flex", gap: "15px" }}>
            <a
              href="/categoria/superheroes"
              style={{
                padding: "15px 25px",
                background: "#1a1a2e",
                color: "white",
                textDecoration: "none",
                fontSize: "16px",
              }}
            >
              Superhéroes
            </a>
            <a
              href="/categoria/manga"
              style={{
                padding: "15px 25px",
                background: "#1a1a2e",
                color: "white",
                textDecoration: "none",
                fontSize: "16px",
              }}
            >
              Manga
            </a>
            <a
              href="/categoria/indie"
              style={{
                padding: "15px 25px",
                background: "#1a1a2e",
                color: "white",
                textDecoration: "none",
                fontSize: "16px",
              }}
            >
              Comics Indie
            </a>
            <a
              href="/categoria/ediciones-limitadas"
              style={{
                padding: "15px 25px",
                background: "#1a1a2e",
                color: "white",
                textDecoration: "none",
                fontSize: "16px",
              }}
            >
              Ediciones Limitadas
            </a>
          </div>
        </section>

        <section style={{ background: "#fff3cd", padding: "25px", borderLeft: "5px solid #f39c12" }}>
          <h2 style={{ fontSize: "24px", color: "#1a1a2e", marginBottom: "15px" }}>Newsletter</h2>
          <p style={{ marginBottom: "20px", fontSize: "16px" }}>
            Suscríbete y recibe las últimas novedades y ofertas exclusivas directamente en tu correo.
          </p>
          <form style={{ display: "flex", gap: "10px" }}>
            <input
              type="email"
              placeholder="Tu email"
              style={{ padding: "12px", fontSize: "16px", border: "2px solid #ddd", flex: 1 }}
            />
            <button
              type="submit"
              style={{
                padding: "12px 30px",
                background: "#f39c12",
                border: "none",
                color: "white",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Suscribirse
            </button>
          </form>
        </section>
      </main>

      <footer style={{ background: "#1a1a2e", color: "white", padding: "30px 20px", marginTop: "50px" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <h3 style={{ fontSize: "18px", marginBottom: "15px" }}>Información</h3>
            <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
              <li>
                <a href="/sobre-nosotros" style={{ color: "#f39c12", textDecoration: "none" }}>
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="/envios" style={{ color: "#f39c12", textDecoration: "none" }}>
                  Envíos
                </a>
              </li>
              <li>
                <a href="/devoluciones" style={{ color: "#f39c12", textDecoration: "none" }}>
                  Devoluciones
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: "18px", marginBottom: "15px" }}>Ayuda</h3>
            <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
              <li>
                <a href="/preguntas-frecuentes" style={{ color: "#f39c12", textDecoration: "none" }}>
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a href="/soporte" style={{ color: "#f39c12", textDecoration: "none" }}>
                  Soporte
                </a>
              </li>
              <li>
                <a href="/terminos" style={{ color: "#f39c12", textDecoration: "none" }}>
                  Términos y Condiciones
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: "18px", marginBottom: "15px" }}>Síguenos</h3>
            <p style={{ margin: "0", lineHeight: "2" }}>Facebook | Twitter | Instagram</p>
          </div>
        </div>
        <div style={{ marginTop: "30px", paddingTop: "20px", borderTop: "1px solid #444", textAlign: "center" }}>
          <p style={{ margin: 0 }}>© 2025 Epic Comics Store. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
