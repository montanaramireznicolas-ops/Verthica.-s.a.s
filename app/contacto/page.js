'use client'; // permite manejar enlaces interactivos

export default function Contacto() {
  return (
    <>
      <h2>Contáctanos</h2>
      <p>
        Si deseas más información sobre nuestras huertas verticales sostenibles,
        puedes escribirnos o seguirnos en nuestras redes. 🌱
      </p>
      <img
  src="/Logo.jpg"
  alt="Huerta vertical sostenible VERTHICA funcionando"
  style={{
    width: "100%",
    borderRadius: "10px",
    margin: "20px 0",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
  }}
/>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1.5rem",
          marginTop: "2rem",
        }}
      >
        {/* Correo */}
        <a
          href="mailto:verthicasas@gmail.com"
          style={cardStyle}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/732/732200.png"
            alt="Correo"
            style={iconStyle}
          />
          <h3>Correo</h3>
          <p>verthicasas@gmail.com</p>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/verthica_s.a.s"
          style={cardStyle}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
            alt="Instagram"
            style={iconStyle}
          />
          <h3>Instagram</h3>
          <p>@verthica_s.a.s</p>
        </a>

        {/* Facebook */}
        <a
          href="https://www.facebook.com/VerthicaSAS"
          style={cardStyle}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
            alt="Facebook"
            style={iconStyle}
          />
          <h3>Facebook</h3>
          <p>Verthica SAS</p>
        </a>

        {/* Sitio web */}
        <a
          href="https://reallygreatsite.com"
          style={cardStyle}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/84/84125.png"
            alt="Sitio web"
            style={iconStyle}
          />
        </a>
      </div>
    </>
  );
}

const cardStyle = {
  background: "#e8f5e9",
  border: "2px solid #4b8c52",
  borderRadius: "14px",
  textAlign: "center",
  padding: "1.5rem",
  textDecoration: "none",
  color: "#2e7d32",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  transition: "transform 0.2s, box-shadow 0.2s",
};

const iconStyle = {
  width: "50px",
  height: "50px",
  marginBottom: "10px",
};
