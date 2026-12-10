import './Productos.css'
import React from "react";

const productos = [
  {
    categoria: "Trámites y documentos",
    servicios: [
      "Constancia de situación fiscal",
      "Opinión de cumplimiento de SAT",
      "Consulta de infracciones",
      "Consulta REPUVE",
      "Citas para trámites vehiculares",
      "Generación y actualización de contraseña SAT",
      "Apoyo con trámite de firma electrónica",
      "Consulta y corrección de CURP",
      "Acta de nacimiento, matrimonio y defunción",
      "Constancia de no antecedentes penales",
      "Constancia de no inhabilitación",
      "Carta de antecedentes no penales",
    ],
  },
  {
    categoria: "Licencias",
    servicios: [
      "Licencia para automovilista",
      "Licencia para motociclista",
      "Licencia de chofer de servicio privado",
      "Licencia de chofer de servicio público",
      "Permisos para personas menores de edad",
    ],
  },
  {
    categoria: "Citas y servicios",
    servicios: [
      "Citas para pasaporte",
      "Citas para INE",
      "Citas para SAT",
      "Citas para IMSS",
      "Citas para ISSSTE",
      "Citas para ISSEMyM",
      "Citas de verificación",
    ],
  },
  {
    categoria: "Servicios jurídicos",
    servicios: [
      "Asesoría jurídica",
      "Elaboración de cartas poder",
      "Contratos sencillos",
      "Escritos y solicitudes",
      "Convenios",
      "Cartas de recomendación",
      "Formatos administrativos",
    ],
  },
  {
    categoria: "Servicios digitales",
    servicios: [
      "Creación y recuperación de correos",
      "Recuperación de cuentas",
      "Elaboración de currículum vitae",
      "Solicitudes y escritos",
      "Llenado de formatos",
      "Escaneo y envío de documentos",
      "Conversión de archivos PDF / Word",
      "Digitalización de documentos",
    ],
  },
  {
    categoria: "Servicios escolares",
    servicios: [
      "Trabajos escolares",
      "Presentaciones",
      "Infografías",
      "Trípticos",
      "Mapas conceptuales",
      "Currículums",
      "Investigaciones",
      "Impresión y engargolado",
    ],
  },
  {
    categoria: "Registro a becas escolares",
    servicios: [
      "Apoyo con registros para estudiantes de kínder",
      "Registro para estudiantes de primaria",
      "Registro para estudiantes de secundaria",
      "Registro para estudiantes de preparatoria",
      "Registro para estudiantes de licenciatura",
      "Registro para estudiantes de posgrado",
    ],
  },
  {
    categoria: "Gestoría vehicular",
    servicios: [
      "Alta de vehículo",
      "Baja de vehículo",
      "Cambio de propietario",
      "Reemplazo de placas",
      "Reposición de tarjeta de circulación",
      "Reposición de placas",
    ],
  },
];

function Productos() {
  return (
    <section className="productos">
      <h2>Nuestros productos y servicios</h2>
      <p>
        Te ofrecemos asesoría y apoyo en diferentes trámites
        y servicios.
      </p>

      <div className="productos-container">
        {productos.map((producto, index) => (
          <div className="producto-card" key={index}>
            <h3>{producto.categoria}</h3>

            <ul>
              {producto.servicios.map((servicio, i) => (
                <li key={i}>{servicio}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Productos;
