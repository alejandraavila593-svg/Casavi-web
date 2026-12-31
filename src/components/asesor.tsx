"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { preguntas, textoOpcion } from "@/asesor/preguntas";
import { recomendar } from "@/asesor/recomendar";
import type { ProductoAsesor, Respuestas, Resultado } from "@/asesor/tipos";
import { CotizarLink } from "@/components/cotizar-link";
import { textoPrecio } from "@/data/precio";

const enlace = "subrayado inline-flex min-h-11 cursor-pointer items-center font-semibold underline-offset-4";

/** Cuatro preguntas y recomendaciones del catálogo. Quién recomienda se define en src/asesor/recomendar.ts. */
export function Asesor({
  productos,
  titulo: Titulo = "h2",
}: {
  productos: ProductoAsesor[];
  titulo?: "h1" | "h2";
}) {
  const [respuestas, setRespuestas] = useState<Partial<Respuestas>>({});
  const [paso, setPaso] = useState(0);
  const [resultado, setResultado] = useState<Resultado>();
  const consulta = useRef(0);
  const encabezado = useRef<HTMLHeadingElement>(null);
  const yaInicio = useRef(false);

  const terminado = paso === preguntas.length;
  const Subtitulo = Titulo === "h1" ? "h2" : "h3";

  // Al cambiar de paso, el foco y la vista van al nuevo encabezado.
  useEffect(() => {
    const el = encabezado.current;
    if (!yaInicio.current || !el) return;
    el.focus({ preventScroll: true });
    const { top, bottom } = el.getBoundingClientRect();
    if (terminado || top < 0 || bottom > window.innerHeight) {
      const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ block: "start", behavior: quieto ? "instant" : "smooth" });
    }
  }, [paso, terminado]);

  function irA(nuevo: number) {
    yaInicio.current = true;
    consulta.current++;
    setPaso(nuevo);
  }

  async function elegir(clave: keyof Respuestas, valor: string) {
    const nuevas = { ...respuestas, [clave]: valor } as Partial<Respuestas>;
    setRespuestas(nuevas);
    const pendiente = preguntas.findIndex((p) => !nuevas[p.clave]);
    irA(pendiente === -1 ? preguntas.length : pendiente);
    if (pendiente !== -1) return;

    setResultado(undefined);
    const turno = consulta.current;
    const nuevo = await recomendar(nuevas as Respuestas, productos);
    if (turno === consulta.current) setResultado(nuevo);
  }

  function reiniciar() {
    setRespuestas({});
    setResultado(undefined);
    irA(0);
  }

  return (
    <section id="asesor" aria-labelledby="asesor-titulo" className="bg-stone">
      <div data-aparece="seccion" className="wrap py-16 sm:py-24">
        {terminado ? (
          <Recomendaciones
            respuestas={respuestas as Respuestas}
            resultado={resultado}
            productos={productos}
            encabezado={encabezado}
            Subtitulo={Subtitulo}
            etiqueta={<Titulo id="asesor-titulo" className="text-xl text-ink-soft">Asesor de Decoración</Titulo>}
            cambiar={irA}
            reiniciar={reiniciar}
          />
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <Titulo id="asesor-titulo" className="text-4xl sm:text-5xl">
                Asesor de Decoración
              </Titulo>
              <p className="mt-5 max-w-sm text-lg text-ink-soft">
                Cuéntanos cómo es tu espacio. Con cuatro respuestas te decimos qué muebles van contigo.
              </p>
            </div>
            <div className="lg:min-h-80">
              <Avance paso={paso} />
              <div key={paso} className="animate-cambio">
                <Subtitulo
                  ref={encabezado}
                  tabIndex={-1}
                  className="mt-7 scroll-mt-24 text-3xl outline-none sm:text-4xl"
                >
                  {preguntas[paso].titulo}
                </Subtitulo>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {preguntas[paso].opciones.map(({ valor, texto, muestra }) => {
                    const { clave } = preguntas[paso];
                    return (
                      <li key={valor}>
                        <button
                          type="button"
                          aria-pressed={respuestas[clave] === valor}
                          onClick={() => elegir(clave, valor)}
                          className="flex min-h-16 w-full cursor-pointer items-center gap-4 border border-ink/25 bg-paper px-5 text-left text-lg transition-colors duration-250 ease-suave hover:border-ink hover:bg-white aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
                        >
                          {muestra && (
                            <span
                              aria-hidden
                              className="size-8 shrink-0 rounded-full border border-ink/20"
                              style={{ backgroundColor: muestra }}
                            />
                          )}
                          {texto}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {paso > 0 && (
                  <button type="button" onClick={() => irA(paso - 1)} className={`${enlace} mt-5`}>
                    Regresar
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Avance({ paso }: { paso: number }) {
  return (
    <div className="flex items-center gap-5">
      <p className="shrink-0 text-ink-soft">
        Pregunta {paso + 1} de {preguntas.length}
      </p>
      <div aria-hidden className="h-px flex-1 bg-ink/20">
        <div
          className="h-px origin-left bg-ink transition-transform duration-400 ease-suave"
          style={{ transform: `scaleX(${(paso + 1) / preguntas.length})` }}
        />
      </div>
    </div>
  );
}

function Recomendaciones({
  respuestas,
  resultado,
  productos,
  encabezado,
  Subtitulo,
  etiqueta,
  cambiar,
  reiniciar,
}: {
  respuestas: Respuestas;
  resultado?: Resultado;
  productos: ProductoAsesor[];
  encabezado: React.Ref<HTMLHeadingElement>;
  Subtitulo: "h2" | "h3";
  etiqueta: React.ReactNode;
  cambiar: (paso: number) => void;
  reiniciar: () => void;
}) {
  const Nombre = Subtitulo === "h2" ? "h3" : "h4";
  const elegido = preguntas.map(({ clave }) => textoOpcion(clave, respuestas[clave]));
  const [espacio, estilo, color, presupuesto] = elegido;
  const busqueda = `Busco: ${espacio}, estilo ${estilo}, color ${color}, presupuesto ${presupuesto}.`;

  return (
    <div className="animate-cambio">
      {etiqueta}
      <Subtitulo
        ref={encabezado}
        tabIndex={-1}
        className="mt-3 max-w-3xl scroll-mt-10 text-4xl outline-none sm:text-5xl"
      >
        Estas son nuestras recomendaciones para ti
      </Subtitulo>
      <p role="status" className="mt-5 max-w-xl text-lg text-ink-soft">
        {resultado ? resultado.mensaje : "Estamos buscando lo que va contigo…"}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {elegido.map((texto, i) => (
          <button
            key={preguntas[i].clave}
            type="button"
            onClick={() => cambiar(i)}
            aria-label={`Cambiar respuesta: ${texto}`}
            className="min-h-11 cursor-pointer border border-ink/30 px-4 transition-colors duration-250 ease-suave hover:bg-ink hover:text-paper"
          >
            {texto}
          </button>
        ))}
        <button type="button" onClick={reiniciar} className={`${enlace} px-3`}>
          Empezar de nuevo
        </button>
      </div>

      {resultado && (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {resultado.recomendaciones.map(({ id, razones }, i) => {
            const producto = productos.find((p) => p.id === id)!;
            const sugerido = producto.sugerencias[respuestas.color];
            return (
              <li
                key={id}
                className="flex animate-subir flex-col bg-paper"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div
                  className={`relative overflow-hidden ${producto.espacio === "comedor" ? "aspect-4/5" : "aspect-3/2"}`}
                >
                  <Image
                    src={sugerido.foto}
                    alt={sugerido.alt}
                    fill
                    sizes="(min-width: 1280px) 390px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  {sugerido.nota && <p className="-mt-3 mb-3 text-sm text-ink-soft">{sugerido.nota}</p>}
                  <Nombre className="text-3xl">{producto.nombre}</Nombre>
                  <p className="mt-2 font-display text-2xl">{textoPrecio(producto)}</p>
                  <ul className="mt-4 divide-y divide-ink/15 border-y border-ink/15 text-ink-soft">
                    {razones.map((razon) => (
                      <li key={razon} className="py-2">
                        {razon}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 mb-2">Colores disponibles</p>
                  <ul className="mb-7 flex flex-wrap gap-2">
                    {producto.colores.map(({ nombre, muestra }) => (
                      <li
                        key={nombre}
                        title={nombre}
                        className={`size-7 rounded-full border border-ink/20 ${nombre === sugerido.nombre ? "outline-2 outline-offset-2 outline-ink" : ""}`}
                        style={{ backgroundColor: muestra }}
                      >
                        <span className="sr-only">{nombre}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto grid gap-3">
                    <Link
                      href={id}
                      aria-label={`Ver producto: ${producto.nombre}`}
                      className="btn border border-ink hover:bg-ink hover:text-paper"
                    >
                      Ver producto
                    </Link>
                    <CotizarLink
                      mensaje={`Hola, usé el Asesor de Decoración y me interesa ${producto.conArticulo} en color ${sugerido.nombre}. ${busqueda}`}
                      className="bg-walnut text-paper hover:bg-ink"
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
