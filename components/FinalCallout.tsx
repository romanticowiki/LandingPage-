import { PixelIcon } from "./PixelIcon";

export function FinalCallout() {
  return (
    <section className="final-callout" aria-labelledby="final-title">
      <div className="site-shell final-callout__inner">
        <span className="final-callout__status"><i />Acceso disponible</span>
        <h2 id="final-title">El laboratorio ya está disponible para el curso.</h2>
        <p>
          Alumnos y maestros con una cuenta autorizada pueden iniciar sesión en el portal. Las credenciales se solicitan dentro del laboratorio, no en esta landing.
        </p>
        <div className="final-callout__actions">
          <a
            className="button button--primary final-callout__primary"
            href="https://lab.aulasremotas.net/guacamole/"
          >
            Entrar al laboratorio
            <PixelIcon name="arrow" size={18} />
          </a>
          <a className="final-callout__secondary" href="#como-funciona">
            Entender cómo funciona
            <PixelIcon name="arrow" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
