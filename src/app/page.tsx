import Carrusel from "./components/Carrusel";
import Navbar from "./components/Navbar";
import ScrollReveal from "./components/ScrollReveal";
import Contador from "./components/Contador";

/* ============================================================
   DELUXE BARBER SHOP - Pagina Principal Premium

   EDITABLE: Modifica las secciones marcadas con "EDITAR AQUI"
   ============================================================ */

// ─── EDITAR AQUI: Datos del negocio ─────────────────────────
const NEGOCIO = {
  nombre: "Deluxe Barber Shop",
  eslogan: "Donde el estilo se encuentra con la tradicion",
  subtitulo: "Experiencia premium en cuidado masculino",
  telefono: "+1 (555) 123-4567",
  email: "contacto@deluxebarbershop.com",
  direccion: "Av. Principal 123, Centro, Ciudad",
  horario: {
    semana: "Lunes a Viernes: 9:00 AM - 8:00 PM",
    sabado: "Sabados: 9:00 AM - 6:00 PM",
    domingo: "Domingos: 10:00 AM - 3:00 PM",
  },
  redes: {
    instagram: "#",
    facebook: "#",
    tiktok: "#",
    whatsapp: "https://wa.me/15551234567",
  },
  stats: {
    anos: 10,
    clientes: 5000,
    barberos: 3,
    servicios: 6,
  },
};

// ─── EDITAR AQUI: Servicios que ofreces ─────────────────────
const SERVICIOS = [
  {
    nombre: "Corte Clasico",
    descripcion:
      "Corte tradicional con tijera y maquina, incluye lavado y peinado profesional.",
    precio: "$15",
    duracion: "30 min",
    icono: "&#9986;",
  },
  {
    nombre: "Corte + Barba",
    descripcion:
      "Combo completo de corte de cabello y arreglo de barba con navaja caliente.",
    precio: "$25",
    duracion: "45 min",
    icono: "&#9996;",
  },
  {
    nombre: "Afeitado Clasico",
    descripcion:
      "Afeitado con navaja, toalla caliente y balsamo post-afeitado premium.",
    precio: "$12",
    duracion: "20 min",
    icono: "&#10024;",
  },
  {
    nombre: "Diseno de Barba",
    descripcion:
      "Perfilado y diseno personalizado de barba con productos de alta gama.",
    precio: "$18",
    duracion: "30 min",
    icono: "&#9733;",
  },
  {
    nombre: "Corte Infantil",
    descripcion:
      "Corte para ninos menores de 12 anos, incluye lavado y peinado.",
    precio: "$10",
    duracion: "20 min",
    icono: "&#9786;",
  },
  {
    nombre: "Tratamiento Capilar",
    descripcion:
      "Hidratacion profunda, masaje capilar y aplicacion de productos premium.",
    precio: "$20",
    duracion: "30 min",
    icono: "&#9830;",
  },
];

// ─── EDITAR AQUI: Barberos del equipo ───────────────────────
const BARBEROS = [
  {
    nombre: "Carlos Martinez",
    rol: "Master Barber",
    experiencia: "15 anos de experiencia",
    especialidad: "Cortes clasicos & Fade",
  },
  {
    nombre: "Miguel Lopez",
    rol: "Barbero Senior",
    experiencia: "10 anos de experiencia",
    especialidad: "Diseno de barba & Afeitado",
  },
  {
    nombre: "Diego Ramirez",
    rol: "Barbero & Estilista",
    experiencia: "8 anos de experiencia",
    especialidad: "Estilos modernos & Color",
  },
];

// ─── EDITAR AQUI: Testimonios de clientes ───────────────────
const TESTIMONIOS = [
  {
    nombre: "Roberto S.",
    texto:
      "El mejor corte que he tenido en mi vida. El ambiente es increible y los barberos son verdaderos artistas. No cambio esta barberia por nada.",
    estrellas: 5,
  },
  {
    nombre: "Andres P.",
    texto:
      "Llevo 3 anos viniendo y nunca me han decepcionado. El afeitado clasico es una experiencia unica que todo hombre deberia probar.",
    estrellas: 5,
  },
  {
    nombre: "Fernando G.",
    texto:
      "Excelente servicio, puntualidad y un trato de primera clase. El ambiente es muy profesional. Totalmente recomendados.",
    estrellas: 5,
  },
];
// ─────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* ── NAVEGACION ── */}
      <Navbar nombre={NEGOCIO.nombre} whatsapp={NEGOCIO.redes.whatsapp} />

      {/* ── HERO ── */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center"
      >
        {/* Background atmosferico barberia */}
        <div className="absolute inset-0 bg-negro">
          <div className="absolute inset-0 bg-[url('/hero-bg.svg')] bg-cover bg-center bg-no-repeat" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,169,110,0.08),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(200,169,110,0.05),transparent_60%)]" />
        </div>

        {/* Decoracion lateral */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-6 items-center z-10">
          <div className="w-px h-20 bg-gradient-to-b from-transparent to-oro/40" />
          <a href={NEGOCIO.redes.instagram} className="text-blanco/30 hover:text-oro transition-colors text-xs tracking-[0.3em] [writing-mode:vertical-lr] rotate-180">INSTAGRAM</a>
          <div className="w-1.5 h-1.5 bg-oro/40 rotate-45" />
          <a href={NEGOCIO.redes.facebook} className="text-blanco/30 hover:text-oro transition-colors text-xs tracking-[0.3em] [writing-mode:vertical-lr] rotate-180">FACEBOOK</a>
          <div className="w-px h-20 bg-gradient-to-b from-oro/40 to-transparent" />
        </div>

        {/* Contenido */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <ScrollReveal>
            <p className="text-oro/80 text-xs md:text-sm uppercase tracking-[0.5em] mb-8 font-light">
              {NEGOCIO.subtitulo}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <h1 className="mb-6">
              <span className="block text-6xl md:text-8xl lg:text-9xl font-heading font-black tracking-wider text-gradient leading-none">
                Deluxe
              </span>
              <span className="block text-lg md:text-2xl uppercase tracking-[0.5em] text-blanco/50 font-light mt-3">
                Barber Shop
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-oro to-transparent mx-auto mb-8" />
            <p className="text-lg md:text-2xl text-blanco/50 tracking-wide font-light max-w-2xl mx-auto font-heading italic">
              &ldquo;{NEGOCIO.eslogan}&rdquo;
            </p>
          </ScrollReveal>

          <ScrollReveal delay={600}>
            <div className="flex flex-col sm:flex-row gap-5 justify-center mt-12">
              <a
                href={NEGOCIO.redes.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium bg-oro text-negro px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-oro-claro hover:shadow-lg hover:shadow-oro/20"
              >
                Reservar Cita
              </a>
              <a
                href="#servicios"
                className="btn-premium border border-blanco/20 text-blanco px-10 py-4 text-sm font-medium uppercase tracking-[0.2em] hover:border-oro/60 hover:text-oro"
              >
                Explorar Servicios
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
          <span className="text-blanco/30 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-oro/60 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── ESTADISTICAS ── */}
      <section className="relative bg-gris-oscuro border-y border-oro/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { valor: NEGOCIO.stats.anos, label: "Anos de Experiencia", sufijo: "+" },
              { valor: NEGOCIO.stats.clientes, label: "Clientes Satisfechos", sufijo: "+" },
              { valor: NEGOCIO.stats.barberos, label: "Barberos Expertos", sufijo: "" },
              { valor: NEGOCIO.stats.servicios, label: "Servicios Premium", sufijo: "" },
            ].map((s) => (
              <ScrollReveal key={s.label} className="scale-in">
                <div className="text-center">
                  <p className="text-4xl md:text-5xl font-heading font-bold text-gradient mb-2">
                    <Contador fin={s.valor} sufijo={s.sufijo} />
                  </p>
                  <p className="text-blanco/40 text-xs uppercase tracking-[0.2em]">
                    {s.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICIOS ── */}
      <section id="servicios" className="py-28 bg-negro relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-oro/3 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-20">
              <p className="text-oro uppercase tracking-[0.4em] text-xs mb-4 font-medium">
                Lo que ofrecemos
              </p>
              <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-wider">
                Nuestros <span className="text-gradient">Servicios</span>
              </h2>
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-oro to-transparent mx-auto mt-8" />
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICIOS.map((s, i) => (
              <ScrollReveal key={s.nombre} delay={i * 100} className="fade-up">
                <div className="card-lift bg-gris-oscuro/80 border border-oro/8 p-8 relative group backdrop-blur-sm h-full">
                  {/* Numero decorativo */}
                  <span className="absolute top-4 right-6 text-6xl font-heading font-bold text-blanco/[0.03] group-hover:text-oro/[0.06] transition-colors duration-500">
                    0{i + 1}
                  </span>
                  {/* Icono */}
                  <div
                    className="text-2xl mb-5 text-oro/60 group-hover:text-oro transition-colors duration-300"
                    dangerouslySetInnerHTML={{ __html: s.icono }}
                  />
                  {/* Contenido */}
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold text-blanco group-hover:text-oro transition-colors duration-300 tracking-wide">
                      {s.nombre}
                    </h3>
                    <span className="text-2xl font-heading font-bold text-gradient">
                      {s.precio}
                    </span>
                  </div>
                  <p className="text-blanco/45 text-sm leading-relaxed mb-5">
                    {s.descripcion}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-oro/30 text-[11px] uppercase tracking-[0.2em]">
                      {s.duracion}
                    </p>
                    <div className="w-8 h-px bg-oro/20 group-hover:w-12 group-hover:bg-oro/50 transition-all duration-500" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── BANNER CTA ── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/trabajo2.jpeg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-negro/80 backdrop-blur-sm" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <p className="text-oro uppercase tracking-[0.4em] text-xs mb-4">
              Reserva ahora
            </p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 tracking-wide">
              Tu mejor version esta a un
              <span className="text-gradient"> corte de distancia</span>
            </h2>
            <p className="text-blanco/50 max-w-xl mx-auto mb-10 leading-relaxed">
              No esperes mas. Agenda tu cita hoy y vive la experiencia Deluxe
              que mereces. Atencion personalizada y resultados excepcionales.
            </p>
            <a
              href={NEGOCIO.redes.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium inline-block bg-oro text-negro px-12 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-oro-claro hover:shadow-xl hover:shadow-oro/20"
            >
              Agendar por WhatsApp
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* ── GALERIA / TRABAJOS ── */}
      <section id="galeria" className="py-28 bg-negro relative">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-oro/3 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-20">
              <p className="text-oro uppercase tracking-[0.4em] text-xs mb-4 font-medium">
                Portafolio
              </p>
              <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-wider">
                Nuestros <span className="text-gradient">Trabajos</span>
              </h2>
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-oro to-transparent mx-auto mt-8" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <Carrusel />
          </ScrollReveal>
        </div>
      </section>

      {/* ── EQUIPO ── */}
      <section id="equipo" className="py-28 bg-gris-oscuro relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-oro/[0.02] rounded-full blur-[200px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-20">
              <p className="text-oro uppercase tracking-[0.4em] text-xs mb-4 font-medium">
                Los mejores profesionales
              </p>
              <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-wider">
                Nuestro <span className="text-gradient">Equipo</span>
              </h2>
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-oro to-transparent mx-auto mt-8" />
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-10">
            {BARBEROS.map((b, i) => (
              <ScrollReveal key={b.nombre} delay={i * 150} className="fade-up">
                <div className="group text-center">
                  {/* Avatar */}
                  <div className="relative w-48 h-48 mx-auto mb-8">
                    <div className="absolute inset-0 bg-gradient-to-br from-oro/20 to-transparent rounded-full group-hover:from-oro/40 transition-all duration-500" />
                    <div className="absolute inset-1 bg-gris rounded-full flex items-center justify-center overflow-hidden">
                      <span className="text-5xl font-heading font-bold text-oro/20 group-hover:text-oro/40 transition-colors duration-500">
                        {b.nombre
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    {/* Ring animado */}
                    <div className="absolute -inset-2 border border-oro/0 rounded-full group-hover:border-oro/20 group-hover:-inset-3 transition-all duration-500" />
                  </div>
                  {/* Info */}
                  <h3 className="text-xl font-heading font-bold mb-1 tracking-wide group-hover:text-oro transition-colors duration-300">
                    {b.nombre}
                  </h3>
                  <p className="text-oro/70 text-xs uppercase tracking-[0.25em] mb-3 font-medium">
                    {b.rol}
                  </p>
                  <div className="w-8 h-px bg-oro/20 mx-auto mb-3" />
                  <p className="text-blanco/35 text-sm">{b.experiencia}</p>
                  <p className="text-blanco/25 text-xs mt-1 italic">
                    {b.especialidad}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIOS ── */}
      <section id="testimonios" className="py-28 bg-negro relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-oro/3 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-20">
              <p className="text-oro uppercase tracking-[0.4em] text-xs mb-4 font-medium">
                Experiencias reales
              </p>
              <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-wider">
                Lo que dicen <span className="text-gradient">Nuestros Clientes</span>
              </h2>
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-oro to-transparent mx-auto mt-8" />
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIOS.map((t, i) => (
              <ScrollReveal key={t.nombre} delay={i * 150} className="fade-up">
                <div className="card-lift bg-gris-oscuro/60 border border-oro/8 p-10 relative backdrop-blur-sm h-full">
                  {/* Comilla decorativa */}
                  <span className="absolute top-6 right-8 text-7xl font-heading text-oro/[0.06] leading-none">
                    &ldquo;
                  </span>
                  {/* Estrellas */}
                  <div className="flex gap-1.5 mb-6">
                    {Array.from({ length: t.estrellas }).map((_, j) => (
                      <span key={j} className="text-oro text-sm">
                        &#9733;
                      </span>
                    ))}
                  </div>
                  {/* Texto */}
                  <p className="text-blanco/55 text-sm leading-[1.8] mb-8 italic font-light">
                    &ldquo;{t.texto}&rdquo;
                  </p>
                  {/* Autor */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-oro/30 to-oro/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-oro">
                        {t.nombre[0]}
                      </span>
                    </div>
                    <div>
                      <p className="text-blanco font-medium text-sm">
                        {t.nombre}
                      </p>
                      <p className="text-oro/40 text-[11px] uppercase tracking-wider">
                        Cliente frecuente
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACTO ── */}
      <section id="contacto" className="py-28 bg-gris-oscuro relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(200,169,110,0.04),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-20">
              <p className="text-oro uppercase tracking-[0.4em] text-xs mb-4 font-medium">
                Visitanos
              </p>
              <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-wider">
                <span className="text-gradient">Contacto</span>
              </h2>
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-oro to-transparent mx-auto mt-8" />
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icono: "&#9742;",
                titulo: "Llamanos",
                lineas: [NEGOCIO.telefono, NEGOCIO.email],
              },
              {
                icono: "&#9200;",
                titulo: "Horario",
                lineas: [
                  NEGOCIO.horario.semana,
                  NEGOCIO.horario.sabado,
                  NEGOCIO.horario.domingo,
                ],
              },
              {
                icono: "&#9873;",
                titulo: "Ubicacion",
                lineas: [NEGOCIO.direccion],
              },
            ].map((c, i) => (
              <ScrollReveal key={c.titulo} delay={i * 150} className="fade-up">
                <div className="card-lift text-center bg-negro/40 border border-oro/8 p-10 backdrop-blur-sm h-full">
                  <div
                    className="text-3xl mb-5 text-oro"
                    dangerouslySetInnerHTML={{ __html: c.icono }}
                  />
                  <h3 className="font-heading font-bold mb-4 uppercase tracking-[0.2em] text-sm text-blanco">
                    {c.titulo}
                  </h3>
                  <div className="w-8 h-px bg-oro/30 mx-auto mb-4" />
                  {c.lineas.map((l) => (
                    <p key={l} className="text-blanco/45 text-sm leading-relaxed">
                      {l}
                    </p>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300}>
            <div className="text-center mt-16">
              <a
                href={NEGOCIO.redes.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium inline-block bg-oro text-negro px-12 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-oro-claro hover:shadow-xl hover:shadow-oro/20"
              >
                Reservar por WhatsApp
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-negro border-t border-oro/8 relative">
        <div className="max-w-7xl mx-auto px-6">
          {/* Top */}
          <div className="py-16 grid md:grid-cols-3 gap-12 items-start">
            {/* Logo */}
            <div>
              <div className="mb-4">
                <span className="text-3xl font-heading font-black text-gradient tracking-wider">Deluxe</span>
                <span className="block text-[10px] uppercase tracking-[0.4em] text-blanco/40 font-light mt-0.5">Barber Shop</span>
              </div>
              <p className="text-blanco/30 text-sm leading-relaxed max-w-xs">
                Experiencia premium en cuidado masculino. Donde cada detalle
                cuenta y cada cliente es unico.
              </p>
            </div>
            {/* Links */}
            <div className="text-center">
              <h4 className="text-xs uppercase tracking-[0.3em] text-oro/60 mb-6 font-medium">
                Navegacion
              </h4>
              <div className="flex flex-col gap-3">
                {["Inicio", "Servicios", "Galeria", "Equipo", "Opiniones", "Contacto"].map(
                  (l) => (
                    <a
                      key={l}
                      href={`#${l.toLowerCase()}`}
                      className="text-blanco/30 hover:text-oro transition-colors text-sm tracking-wider"
                    >
                      {l}
                    </a>
                  )
                )}
              </div>
            </div>
            {/* Redes */}
            <div className="md:text-right">
              <h4 className="text-xs uppercase tracking-[0.3em] text-oro/60 mb-6 font-medium">
                Siguenos
              </h4>
              <div className="flex md:justify-end gap-6">
                {[
                  { nombre: "Instagram", url: NEGOCIO.redes.instagram },
                  { nombre: "Facebook", url: NEGOCIO.redes.facebook },
                  { nombre: "TikTok", url: NEGOCIO.redes.tiktok },
                  { nombre: "WhatsApp", url: NEGOCIO.redes.whatsapp },
                ].map((r) => (
                  <a
                    key={r.nombre}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blanco/30 hover:text-oro transition-colors text-xs uppercase tracking-wider"
                  >
                    {r.nombre}
                  </a>
                ))}
              </div>
            </div>
          </div>
          {/* Bottom */}
          <div className="border-t border-oro/5 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-blanco/20 text-xs tracking-wider">
              &copy; 2026 {NEGOCIO.nombre}. Todos los derechos reservados.
            </p>
            <p className="text-blanco/15 text-[10px] uppercase tracking-[0.2em]">
              Crafted with precision
            </p>
          </div>
        </div>
      </footer>

      {/* ── BOTON FLOTANTE WHATSAPP ── */}
      <a
        href={NEGOCIO.redes.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white">
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.96A15.9 15.9 0 0016.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.335 22.594c-.39 1.1-1.932 2.014-3.168 2.28-.846.18-1.95.324-5.67-1.218-4.762-1.972-7.826-6.81-8.064-7.126-.23-.316-1.932-2.574-1.932-4.908s1.222-3.48 1.656-3.958c.434-.478.948-.598 1.264-.598.316 0 .632.004.908.016.292.014.684-.11 1.07.816.39.948 1.33 3.242 1.446 3.478.118.236.196.51.04.826-.158.316-.236.512-.472.788-.236.276-.496.616-.708.826-.236.236-.482.492-.208.964.276.472 1.224 2.02 2.63 3.272 1.808 1.61 3.332 2.108 3.806 2.344.472.236.75.196 1.026-.118.276-.316 1.184-1.382 1.5-1.856.316-.478.632-.394 1.066-.236.434.158 2.728 1.286 3.196 1.52.472.236.786.354.904.55.116.196.116 1.132-.274 2.232z" />
        </svg>
      </a>
    </main>
  );
}
