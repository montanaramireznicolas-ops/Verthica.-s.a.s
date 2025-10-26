export default function Page() {
  return (
    <>
      <h2>¿Quiénes Somos?</h2>
      <p>
        Somos <strong>VERTHICA S.A.S</strong>, una empresa ecológica dedicada al diseño e instalación
        de huertas verticales sostenibles. Fabricamos estructuras con guadua rolliza y tela geotextil,
        promoviendo el autoconsumo orgánico y la conexión con la naturaleza en espacios urbanos reducidos.
      </p>

      {/* Foto principal */}
      <img
  src="/portada.jpg"
  alt="Huerta vertical sostenible VERTHICA S.A.S"
  style={{
    width: "100%",
    borderRadius: "12px",
    margin: "20px 0",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
  }}
/>


      <h3>Nuestro Objetivo</h3>
      <p>
        Transformar espacios urbanos en áreas verdes productivas, fomentando la sostenibilidad,
        la alimentación saludable y el bienestar ambiental.
      </p>

      <h3>Equipo Fundador</h3>
      <ul>
        <li><strong>Heidy Andrade:</strong> Dirección Financiera</li>
        <li><strong>Kevin Guerrero:</strong> Producción y Compras</li>
        <li><strong>Nicolás Montaña:</strong> Marketing y Ventas</li>
      </ul>
    </>
  );
}
