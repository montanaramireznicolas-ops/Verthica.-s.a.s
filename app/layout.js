export const metadata = {
  title: "VERTHICA S.A.S | Huertas Verticales Sostenibles",
  description: "Huertas ecológicas en espacios urbanos reducidos. Verthica S.A.S.",
};

const link = {
  color: "white",
  margin: "0 12px",
  textDecoration: "none",
  fontWeight: "bold",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <header style={{ background: "#7bc47f", color: "#fff", padding: "1.5rem", textAlign: "center" }}>
          <h1>VERTHICA S.A.S</h1>
          <p>Huertas Verticales Sostenibles</p>
        </header>

        <nav style={{ background: "#5aa15c", textAlign: "center", padding: "0.8rem" }}>
          <a href="/" style={link}>Inicio</a>
          <a href="/instalacion" style={link}>Instalación</a>
          <a href="/funcionamiento" style={link}>Funcionamiento</a>
          <a href="/precio" style={link}>Precio</a>
          <a href="/planos" style={link}>Planos</a>
          <a href="/contacto" style={link}>Contacto</a>
        </nav>

        <main style={{ padding: "2rem", maxWidth: "900px", margin: "auto" }}>
          {children}
        </main>

        <footer style={{ background: "#4b8c52", color: "white", textAlign: "center", padding: "1rem", marginTop: "3rem" }}>
          <p>© 2025 VERTHICA S.A.S | Innovación ecológica y sostenible</p>
        </footer>
      </body>
    </html>
  );
}
