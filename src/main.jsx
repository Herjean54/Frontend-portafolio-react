import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styless.css'; 
import './logica.js';
import certificadoB2 from './imagenes/certificadob2.png';
import comunicacion from './imagenes/comunicacion.png';
import github from './imagenes/github.png';
import html from './imagenes/html.png';
import iconJava from './imagenes/icon-java.png';
import iconJs from './imagenes/icon-js.png';
import iconCss from './imagenes/iconCss.png';
import javaScrpt from './imagenes/javaScrpt.png'; // Ojo con el nombre del archivo
import luna from './imagenes/luna.png';
import pizzas from './imagenes/pizzas.png';
import python from './imagenes/python.png';
import react from './imagenes/react.png';
import sol from './imagenes/sol.png';
import springBoot from './imagenes/springBoot.png';
import yo from './imagenes/yo.jpeg';

import cReact from './imagenesCarrusel/CCreact.png';
import cCss from './imagenesCarrusel/Ccss.png';
import cHtml from './imagenesCarrusel/Chtml.png';
import cJava from './imagenesCarrusel/Cjava.png';
import cJavascript from './imagenesCarrusel/Cjavascript.png';
import cPhp from './imagenesCarrusel/Cphp.png';
import cPython from './imagenesCarrusel/Cpython.png';
import cSpring from './imagenesCarrusel/Cspring.png';


const root=createRoot(document.getElementById('root'))
root.render(
  <React.Fragment>
    <div>
      <header className="conteiner-header">
        <h3>Herjean M.</h3>
        <nav>
          <ul className="list-nav">
            <li><a href="#proyectos">Proyectos</a></li>
            <li><a href="#estudios">Estudios</a></li>
            <li><a href="#habilidades">Habilidades</a></li>
            <li><a href="#contacto">Contacto</a></li>
            <button className="btn-cambiar-color">
              <img id="imagen-luna" src={luna} alt="Icono" />
            </button>
          </ul>
        </nav>
      </header>

      <main className="wrapper">
        <div className="inicio">
          <div className="inicio-descripcion">
            <h1>Hola, soy Herjean Murillo
              <span>Full Stack Developer</span>
            </h1>
            <p>Un año de experiencia en desarrollo de aplicaciones web, trabajando 
              tanto en frontend como backend. Experiencia en creación de interfaces, desarrollo de 
              APIs REST y manejo de bases de datos. Enfocado en escribir código limpio, 
              aprender continuamente y construir soluciones funcionales y escalables.</p>
            <a href="https://github.com/Herjean54" target="_blank" rel="noreferrer">
              <button className="mi-github">
                <img className="icono-github" src={github} alt="GitHub" />
                <h5>GitHub</h5>
              </button>
            </a>
          </div>
          <img className="mi-foto" src={yo} alt="Mi foto" />
        </div>

        <div className="text-proyecto">
          <h1 id="proyectos"> Proyectos</h1>
        </div>

        <section className="proyects">
          <div className="conteiner-proyectos">
            {/* Tienda de Carros */}
            <div className="items-cards">
              <img className="imagen-proyecto" src="https://i.pinimg.com/1200x/12/33/6e/12336ef2701ebce231e9b3eb3ca2a393.jpg" alt="Carros" />
              <h3>Tienda de ventas de carros</h3>
              <h4>Plataforma web diseñada para la visualización y gestión de vehículos en venta </h4>
              <div className="icons">
                <img src={html} alt="HTML" />
                <img src={iconCss} alt="CSS" />
                <img src={iconJs} alt="JS" />
                <img src={iconJava} alt="Java" />
              </div>
            </div>

            {/* Catálogo Relojes */}
            <div className="items-cards">
              <img className="imagen-proyecto" src="https://media.glamour.com/photos/56965ee5eaefd309768da308/master/w_1600%2Cc_limit/fashion-2013-10-saks-off-fifth-main.jpg" alt="Relojes" />
              <h3>Catalogo de venta de relojes</h3>
              <h4>Plataforma web enfocada en la exhibición y venta de relojes elegantes</h4>
              <div className="icons">
                <img src={html} alt="HTML" />
                <img src={iconCss} alt="CSS" />
                <img src={iconJs} alt="JS" />
                <img src={react} alt="React" />
              </div>
            </div>

            {/* E-commerce Zapatos */}
            <div className="items-cards">
              <img className="imagen-proyecto" src="https://img.freepik.com/premium-photo/sneakers-ecommerce-website-lending-page_985323-10178.jpg" alt="Zapatos" />
              <h3>E-commerce de zapatos</h3>
              <h4>Tienda digital dedicada a la venta de calzado urbano y deportivo</h4>
              <div className="icons">
                <img src={html} alt="HTML" />
                <img src={iconCss} alt="CSS" />
                <img src={iconJs} alt="JS" />
                <img src={python} alt="Python" />
              </div>
            </div>

            {/* Hamburguesas */}
            <div className="items-cards">
              <img className="imagen-proyecto" src="https://mir-s3-cdn-cf.behance.net/project_modules/1400/d79ac093959267.5e887693112e2.jpg" alt="Hamburguesas" />
              <h3>Pedidos de Hamburguesas</h3>
              <h4>Tienda online especializada en hamburguesas personalizadas</h4>
              <div className="icons">
                <img src={html} alt="HTML" />
                <img src={iconCss} alt="CSS" />
                <img src={iconJs} alt="JS" />
                <img src={iconJava} alt="Java" />
              </div>
            </div>

            {/* Busca Minas */}
            <div className="items-cards">
              <img className="imagen-proyecto" src="https://tse4.mm.bing.net/th/id/OIP.mkUAdQwPRp28nTiFuS7HbAHaEp?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Busca Minas" />
              <h3>Busca Minas</h3>
              <h4>Juego interactivo basado en lógica y estrategia</h4>
              <div className="icons">
                <img src={html} alt="HTML" />
                <img src={iconCss} alt="CSS" />
                <img src={iconJs} alt="JS" />
                <img src={iconJava} alt="Java" />
              </div>
            </div>
          </div>
        </section>

        <h1 id="estudios">Estudios</h1>
        <section className="formacion">
          <article>
            <div className="article-item1">
              <h3>Spring</h3>
              <p>Certificación en Spring Boot - Framework líder para el desarrollo de aplicaciones Java.</p>
            </div>
            <img className="spring" src={springBoot} alt="Spring Boot" />
          </article>
          <article>
            <img className="b2" src={certificadoB2} alt="Inglés B2" />
            <div className="article-item2">
              <h3>Ingles</h3>
              <p>Marco Común Europeo de Referencia</p>
            </div>
          </article>
          <article>
            <img className="comunicacion" src={comunicacion} alt="Comunicación" />
            <div className="article-item3">
              <h3>comunicacion</h3>
              <p>Técnico en Comunicación Empresarial</p>
            </div>
          </article>
          <article>
            <img className="javaS" src={javaScrpt} alt="JavaScript" />
            <div className="article-item4">
              <h3>JavaScript</h3>
              <p>Lenguaje esencial para el desarrollo web moderno.</p>
            </div>
          </article>
        </section>

        <section id="habilidades">
          <header className="header-habilidades">
            <h1>Habilidades</h1>
          </header>
          <div className="carrusel">
            <div className="group">
              <img src={cHtml} alt="HTML" />
              <img src={cCss} alt="CSS" />
              <img src={cJava} alt="Java" />
              <img src={cPython} alt="Python" />
              <img src={cReact} alt="React" />
              <img src={cJavascript} alt="JS" />
              <img src={cPhp} alt="PHP" />
              <img src={cSpring} alt="Spring" />
              {/* Repetidos para el bucle infinito */}
              <img src={cHtml} alt="HTML" />
              <img src={cCss} alt="CSS" />
              <img src={cJava} alt="Java" />
              <img src={cPython} alt="Python" />
              <img src={cReact} alt="React" />
              <img src={cJavascript} alt="JS" />
              <img src={cPhp} alt="PHP" />
              <img src={cSpring} alt="Spring" />
            </div>
          </div>
        </section>

        <h1 id="experiencias">Experiencia Profesional</h1>
        <section className="section-experiencias">
  <div id="lista-experiencias" className="grid-experiencias">
    {/* Las tarjetas se cargan aquí desde la API gracias a cargarExperiencias() */}
  </div>

  <div className="contenedor-formulario">
    <h2 id="titulo-form">Agregar Experiencia</h2>
    <form className="form-experiencia" id="form-experiencia">
      <input type="hidden" id="exp-id" />
      
      <label>Empresa</label>
      <input className="input-form" type="text" id="exp-empresa" placeholder="Ej: Google" />
      
      <label>Cargo</label>
      <input className="input-form" type="text" id="exp-cargo" placeholder="Ej: Desarrollador Backend" />
      
      <label>Descripción</label>
      <textarea className="input-form text-area" id="exp-descripcion" placeholder="Describe tus responsabilidades..." />
      
      <div className="fila-anios">
        <div className="campo-anio">
          <label>Año inicio</label>
          <input className="input-form" type="number" id="exp-inicio" placeholder="2020" />
        </div>
        <div className="campo-anio">
          <label>Año fin</label>
          <input className="input-form" type="number" id="exp-fin" placeholder="2023" />
        </div>
      </div>

      <div className="botones-form">
        {/* Agregamos onClick para conectar con la función guardarExperiencia */}
        <button 
          type="button" 
          className="btn-guardar" 
          onClick={() => window.guardarExperiencia()}
        >
          Guardar
        </button>

        {/* Agregamos id y onClick para que el JS pueda ocultarlo/mostrarlo y limpiar el form */}
        <button 
          type="button" 
          id="btn-cancelar" 
          className="btn-cancelar" 
          style={{ display: 'none' }} 
          onClick={() => window.cancelarEdicion()}
        >
          Cancelar
        </button>
      </div>
    </form>
  </div>
</section>

        <section className="section-contacto">
          <header className="header-contacto" id="contacto">
            <h1>Contactame</h1>
            <h5>¿Estás interesado en trabajar juntos? ¡Contáctame!</h5>
          </header>
          <form className="form-contacto">
            <label htmlFor="name"> Nombre </label>
            <input id="name" className="input-form" type="text" />
            <label> Correo Electronico </label>
            <input id="correo" className="input-form" type="email" />
            <label htmlFor="mensaje">Mensaje </label>
            <textarea id="mensaje" className="input-form text-area" required />
            <input id="enviarFormulario" type="submit" value="Enviar" />
          </form>
        </section>

        {/* AQUÍ ESTÁ TU FOOTER RECUPERADO */}
        <footer className="footer">
          <div className="footer-container">
            <p className="footer-text">
              Nota: Este portafolio fue desarrollado como parte de una actividad académica utilizando 
              HTML, CSS y JavaScript. La información mostrada sobre experiencia, proyectos y 
              certificaciones corresponde a información falsa, solo fue utilizada únicamente 
              con fines prácticos para cumplir con los requisitos de la actividad. La idea es usar este proyecto
              como plantilla en un futuro, cuando ya haya adquirido más estudios e experiencias.
            </p>
            <p className="footer-copy">
              © 2026 | Portafolio personal
            </p>
          </div>
        </footer>
      </main>
    </div>
  </React.Fragment>
)