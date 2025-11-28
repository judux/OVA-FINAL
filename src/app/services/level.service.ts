import { Injectable } from '@angular/core';
import { Level } from '../models/level.model';

@Injectable({
  providedIn: 'root'
})
export class LevelService {
  private levels: Level[] = [
    {
      id: 1,
      title: '¿Qué es Machine Learning?',
      description: 'Aprende los fundamentos del aprendizaje automático',
      icon: 'lightbulb',
      color: 'blue',
      content: `
        <div class="level-1-container">
          <div class="level-1-section">
            <h2 class="level-1-title">Qué es Machine Learning</h2>
            <p class="level-1-text">El Machine Learning es cuando una computadora aprende sola usando ejemplos, igual que tú aprendes practicando muchas veces.</p>
            <p class="level-1-text">En vez de decirle exactamente qué hacer, le mostramos muchos ejemplos para que ella descubra cómo hacerlo bien.</p>
          </div>

          <div class="level-1-section">
            <h2 class="level-1-title">Cómo aprende</h2>
            <div class="level-1-steps">
              <div class="level-1-step-card">
                <div class="step-number">1</div>
                <p class="step-text">Mira ejemplos.</p>
              </div>
              <div class="level-1-step-card">
                <div class="step-number">2</div>
                <p class="step-text">Intenta adivinar la respuesta.</p>
              </div>
              <div class="level-1-step-card">
                <div class="step-number">3</div>
                <p class="step-text">Se equivoca.</p>
              </div>
              <div class="level-1-step-card">
                <div class="step-number">4</div>
                <p class="step-text">Aprende del error.</p>
              </div>
              <div class="level-1-step-card">
                <div class="step-number">5</div>
                <p class="step-text">Lo intenta otra vez y mejora.</p>
              </div>
            </div>
          </div>

          <div class="level-1-section">
            <h2 class="level-1-title">Dónde lo ves todos los días</h2>
            <div class="level-1-examples">
              <div class="level-1-example-card">
                <p class="example-text">El celular que reconoce tu cara.</p>
              </div>
              <div class="level-1-example-card">
                <p class="example-text">YouTube o TikTok recomendándote videos que te gustan.</p>
              </div>
              <div class="level-1-example-card">
                <p class="example-text">El corrector que te sugiere palabras.</p>
              </div>
              <div class="level-1-example-card">
                <p class="example-text">Apps que reconocen animales, plantas o tu voz.</p>
              </div>
            </div>
          </div>

          <p class="level-1-cta">Completa el mini-juego del nivel para desbloquear el siguiente.</p>
        </div>
      `,
      hasGame: true
    },
    {
      id: 2,
      title: 'Machine Learning en tu Vida',
      description: 'Descubre dónde está el ML a tu alrededor',
      icon: 'visibility',
      color: 'red',
      content: `
        <div class="level-2-container">
          <div class="level-2-section">
            <h2 class="level-2-title">¿Dónde está Machine Learning?</h2>
            <p class="level-2-text">El Machine Learning está en todos lados, aunque no lo veas. Desde la mañana hasta la noche, usas cosas con "máquinas inteligentes" que aprenden sobre ti.</p>
          </div>

          <div class="level-2-section">
            <h2 class="level-2-title">En tu teléfono</h2>
            <div class="level-2-cards">
              <div class="level-2-card">
                <p class="card-title">Reconocimiento facial</p>
                <p class="card-text">Tu teléfono aprende a reconocer tu cara.</p>
              </div>
              <div class="level-2-card">
                <p class="card-title">Teclado predictivo</p>
                <p class="card-text">Sugiere palabras que usas frecuentemente.</p>
              </div>
              <div class="level-2-card">
                <p class="card-title">Cámara inteligente</p>
                <p class="card-text">Mejora tus fotos automáticamente.</p>
              </div>
            </div>
          </div>

          <div class="level-2-section">
            <h2 class="level-2-title">En internet</h2>
            <div class="level-2-cards">
              <div class="level-2-card">
                <p class="card-title">YouTube</p>
                <p class="card-text">Te recomienda vídeos que te van a gustar.</p>
              </div>
              <div class="level-2-card">
                <p class="card-title">Google</p>
                <p class="card-text">Busca información mejor según lo que escribes.</p>
              </div>
              <div class="level-2-card">
                <p class="card-title">Redes sociales</p>
                <p class="card-text">Muestran posts que probablemente te gusten.</p>
              </div>
            </div>
          </div>

          <div class="level-2-section">
            <h2 class="level-2-title">En el mundo real</h2>
            <div class="level-2-cards">
              <div class="level-2-card">
                <p class="card-title">Coches inteligentes</p>
                <p class="card-text">Aprenden a conducir solos sin chofer.</p>
              </div>
              <div class="level-2-card">
                <p class="card-title">Doctores modernos</p>
                <p class="card-text">Las máquinas detectan enfermedades temprano.</p>
              </div>
              <div class="level-2-card">
                <p class="card-title">Videojuegos</p>
                <p class="card-text">Los enemigos aprenden de tus movimientos.</p>
              </div>
            </div>
          </div>

          <p class="level-2-cta">Completa el mini-juego para desbloquear el siguiente nivel.</p>
        </div>
      `,
      hasGame: true
    },
    {
      id: 3,
      title: 'Aprende Jugando',
      description: 'Pon a prueba tus habilidades con juegos interactivos',
      icon: 'sports_esports',
      color: 'yellow',
      content: `
        <div class="level-3-container">
          <div class="level-3-section">
            <h2 class="level-3-title">Clasificador de SPAM</h2>
            <p class="level-3-text">Los filtros de correo usan Machine Learning para separar automáticamente el correo basura (SPAM) de los mensajes importantes. ¡Ahora tú serás el clasificador!</p>
          </div>

          <div class="level-3-section">
            <h2 class="level-3-title">¿Cómo funciona?</h2>
            <div class="level-3-cards">
              <div class="level-3-card">
                <p class="card-title">🎯 Identifica el SPAM</p>
                <p class="card-text">Haz clic en los correos basura que caen: dinero, pastillas, casinos y virus.</p>
              </div>
              <div class="level-3-card">
                <p class="card-title">⚡ Sé rápido</p>
                <p class="card-text">Tienes 60 segundos para alcanzar 100 puntos eliminando SPAM.</p>
              </div>
              <div class="level-3-card">
                <p class="card-title">✉️ Protege lo importante</p>
                <p class="card-text">¡Cuidado! No elimines los correos legítimos o perderás puntos.</p>
              </div>
            </div>
          </div>

          <div class="level-3-section">
            <h2 class="level-3-title">¿Por qué es Machine Learning?</h2>
            <p class="level-3-text">Los algoritmos de ML aprenden a reconocer patrones en millones de correos para clasificarlos automáticamente. Tú estás simulando este proceso de clasificación supervisada.</p>
            <p class="level-3-text">¡Demuestra que puedes ser tan preciso como una IA!</p>
          </div>

          <p class="level-3-cta">Juega y demuestra que entiendes Machine Learning.</p>
        </div>
      `,
      hasGame: true
    },
    {
      id: 4,
      title: 'Reconocimiento de Imágenes',
      description: 'Conviértete en un detective de píxeles',
      icon: 'image_search',
      color: 'purple',
      content: `
        <div class="level-4-container">
          <div class="level-4-section">
            <h2 class="level-4-title">¿Cómo ven las máquinas?</h2>
            <p class="level-4-text">Las máquinas no ven como tú. Tú ves una foto bonita. La máquina ve millones de números que representan colores pequeñitos.</p>
            <p class="level-4-text">Es como si la máquina fuera un robot que solo entiende números, pero muy, muy inteligente.</p>
          </div>

          <div class="level-4-section">
            <h2 class="level-4-title">Los píxeles: los bloques de construcción</h2>
            <div class="level-4-cards">
              <div class="level-4-card">
                <p class="card-title">¿Qué es un píxel?</p>
                <p class="card-text">Un cuadrado minúsculo de un solo color en una imagen.</p>
              </div>
              <div class="level-4-card">
                <p class="card-title">Cada píxel = un número</p>
                <p class="card-text">Representa rojo, azul, verde o cualquier otro color.</p>
              </div>
              <div class="level-4-card">
                <p class="card-title">Una imagen completa</p>
                <p class="card-text">Es una tabla gigante de millones de números unidos.</p>
              </div>
            </div>
          </div>

          <div class="level-4-section">
            <h2 class="level-4-title">Cómo aprende a reconocer</h2>
            <div class="level-4-cards">
              <div class="level-4-card">
                <p class="card-title">Paso 1: Características simples</p>
                <p class="card-text">Aprende a ver bordes, líneas, colores.</p>
              </div>
              <div class="level-4-card">
                <p class="card-title">Paso 2: Características complejas</p>
                <p class="card-text">Combina características para ver formas (círculos, triángulos).</p>
              </div>
              <div class="level-4-card">
                <p class="card-title">Paso 3: Reconoce objetos</p>
                <p class="card-text">Junta todo: reconoce caras, animales, cosas reales.</p>
              </div>
            </div>
          </div>

          <div class="level-4-section">
            <h2 class="level-4-title">Usos increíbles en la vida real</h2>
            <p class="level-4-text">Desbloquear tu teléfono con tu cara. Detectar cáncer en radiografías. Autos que ven la carretera. Drones que reconocen objetos.</p>
          </div>

          <p class="level-4-cta">Completa el juego para ver cómo reconoce una máquina imágenes.</p>
        </div>
      `,
      hasGame: true
    },
    {
      id: 6,
      title: 'Predicción y Decisiones',
      description: 'Cómo predicen las máquinas',
      icon: 'auto_awesome',
      color: 'yellow',
      content: `
        <div class="level-6-container">
          <div class="level-6-section">
            <h2 class="level-6-title">El superpoder de predecir</h2>
            <p class="level-6-text">Una cosa increíble es que las máquinas pueden predecir el futuro basándose en el pasado. Aprenden de lo que pasó antes para adivinar qué va a pasar después.</p>
          </div>

          <div class="level-6-section">
            <h2 class="level-6-title">¿Cómo predice una máquina?</h2>
            <div class="level-6-cards">
              <div class="level-6-card">
                <p class="card-number">1</p>
                <p class="card-title">Analiza patrones</p>
                <p class="card-text">Estudia datos del pasado para encontrar patrones.</p>
              </div>
              <div class="level-6-card">
                <p class="card-number">2</p>
                <p class="card-title">Encuentra relaciones</p>
                <p class="card-text">Descubre cómo una cosa afecta a otra (causa y efecto).</p>
              </div>
              <div class="level-6-card">
                <p class="card-number">3</p>
                <p class="card-title">Predice lo nuevo</p>
                <p class="card-text">Usa esos patrones para predecir con datos nunca vistos.</p>
              </div>
            </div>
          </div>

          <div class="level-6-section">
            <h2 class="level-6-title">Predicciones que cambian el mundo</h2>
            <div class="level-6-cards">
              <div class="level-6-card">
                <p class="card-title">El clima</p>
                <p class="card-text">Predicen si mañana llueve usando datos históricos.</p>
              </div>
              <div class="level-6-card">
                <p class="card-title">La medicina</p>
                <p class="card-text">Predicen si alguien está enfermo antes de tener síntomas.</p>
              </div>
              <div class="level-6-card">
                <p class="card-title">Recomendaciones</p>
                <p class="card-text">Predicen qué películas te van a encantar.</p>
              </div>
              <div class="level-6-card">
                <p class="card-title">Seguridad</p>
                <p class="card-text">Detectan transacciones sospechosas al instante.</p>
              </div>
            </div>
          </div>

          <div class="level-6-section">
            <h2 class="level-6-title">Las predicciones nos ayudan a decidir</h2>
            <p class="level-6-text">Fabricas saben qué productos hacer. Doctores eligen mejor tratamiento. Bancos deciden quién recibe préstamo de forma justa.</p>
          </div>

          <p class="level-6-cta">Completa el juego para dominar las predicciones.</p>
        </div>
      `,
      hasGame: true
    },
    {
      id: 7,
      title: 'Datos e Inteligencia Artificial',
      description: 'La importancia de los datos en IA',
      icon: 'school',
      color: 'blue',
      content: `
        <div class="level-7-container">
          <div class="level-7-section">
            <h2 class="level-7-title">El poder de los datos</h2>
            <p class="level-7-text">Si Machine Learning es aprender de datos, entonces los DATOS son lo más importante. Sin datos, la máquina no puede aprender nada.</p>
          </div>

          <div class="level-7-section">
            <h2 class="level-7-title">¿Qué son los datos?</h2>
            <div class="level-7-cards">
              <div class="level-7-card">
                <p class="card-title">Números</p>
                <p class="card-text">Edades, temperaturas, precios, puntuaciones.</p>
              </div>
              <div class="level-7-card">
                <p class="card-title">Texto</p>
                <p class="card-text">Comentarios, emails, mensajes, libros.</p>
              </div>
              <div class="level-7-card">
                <p class="card-title">Imágenes</p>
                <p class="card-text">Fotos, radiografías, mapas, dibujos.</p>
              </div>
              <div class="level-7-card">
                <p class="card-title">Audio</p>
                <p class="card-text">Canciones, discursos, voces, sonidos.</p>
              </div>
            </div>
          </div>

          <div class="level-7-section">
            <h2 class="level-7-title">Cantidad vs Calidad</h2>
            <div class="level-7-cards">
              <div class="level-7-card">
                <p class="card-title">Cantidad</p>
                <p class="card-text">Más datos = la máquina aprende mejor.</p>
              </div>
              <div class="level-7-card">
                <p class="card-title">Calidad</p>
                <p class="card-text">Datos incorrectos = malas predicciones.</p>
              </div>
            </div>
            <p class="level-7-text">Es mejor tener 100 datos perfectos que 1 millón de datos basura.</p>
          </div>

          <div class="level-7-section">
            <h2 class="level-7-title">El ciclo de datos en ML</h2>
            <div class="level-7-cards">
              <div class="level-7-card">
                <p class="card-number">1</p>
                <p class="card-text">Recopila datos</p>
              </div>
              <div class="level-7-card">
                <p class="card-number">2</p>
                <p class="card-text">Limpia y prepara</p>
              </div>
              <div class="level-7-card">
                <p class="card-number">3</p>
                <p class="card-text">Entrena la máquina</p>
              </div>
              <div class="level-7-card">
                <p class="card-number">4</p>
                <p class="card-text">Prueba y mejora</p>
              </div>
              <div class="level-7-card">
                <p class="card-number">5</p>
                <p class="card-text">Usa en la vida real</p>
              </div>
            </div>
          </div>

          <p class="level-7-cta">Juega para entender cómo se preparan los datos.</p>
        </div>
      `,
      hasGame: true
    },
    {
      id: 8,
      title: 'Futuro de Machine Learning',
      description: 'Tendencias y aplicaciones emergentes',
      icon: 'rocket_launch',
      color: 'red',
      content: `
        <div class="level-8-container">
          <div class="level-8-section">
            <h2 class="level-8-title">El futuro está aquí</h2>
            <p class="level-8-text">Machine Learning está revolucionando el mundo en este preciso momento. Veamos qué cosas increíbles nos esperan en el futuro próximo.</p>
          </div>

          <div class="level-8-section">
            <h2 class="level-8-title">Tendencias actuales (Ya existen)</h2>
            <div class="level-8-cards">
              <div class="level-8-card">
                <p class="card-title">Deep Learning</p>
                <p class="card-text">Redes neuronales muy profundas que aprenden patrones super complejos.</p>
              </div>
              <div class="level-8-card">
                <p class="card-title">IA Explicable</p>
                <p class="card-text">Entender POR QUÉ una máquina toma una decisión (no solo QUÉ).</p>
              </div>
              <div class="level-8-card">
                <p class="card-title">IA en el Edge</p>
                <p class="card-text">Máquinas inteligentes en dispositivos pequeños: teléfonos, relojes, autos.</p>
              </div>
              <div class="level-8-card">
                <p class="card-title">IA Generativa</p>
                <p class="card-text">Máquinas que crean cosas nuevas: imágenes, texto, música.</p>
              </div>
            </div>
          </div>

          <div class="level-8-section">
            <h2 class="level-8-title">Aplicaciones del futuro</h2>
            <div class="level-8-cards">
              <div class="level-8-card">
                <p class="card-title">Medicina</p>
                <p class="card-text">Detectar enfermedades y descubrir medicinas revolucionarias.</p>
              </div>
              <div class="level-8-card">
                <p class="card-title">Energía</p>
                <p class="card-text">Paneles solares inteligentes que generan más energía.</p>
              </div>
              <div class="level-8-card">
                <p class="card-title">Clima</p>
                <p class="card-text">Predecir desastres naturales y proteger a la gente.</p>
              </div>
              <div class="level-8-card">
                <p class="card-title">Educación</p>
                <p class="card-text">Tutores inteligentes que se adaptan a cada estudiante.</p>
              </div>
            </div>
          </div>

          <div class="level-8-section">
            <h2 class="level-8-title">Los desafíos que debemos resolver</h2>
            <div class="level-8-cards">
              <div class="level-8-card">
                <p class="card-title">Privacidad</p>
                <p class="card-text">Proteger tus datos personales mientras usamos ML.</p>
              </div>
              <div class="level-8-card">
                <p class="card-title">Ética</p>
                <p class="card-text">Asegurar que la IA sea justa y sin sesgos.</p>
              </div>
              <div class="level-8-card">
                <p class="card-title">Seguridad</p>
                <p class="card-text">Protegernos de usos malos de la inteligencia artificial.</p>
              </div>
            </div>
          </div>

          <p class="level-8-cta">Juega y piensa en el futuro de la IA.</p>
        </div>
      `,
      hasGame: true
    },
    {
      id: 9,
      title: 'Examen Final',
      description: 'Demuestra todo lo que has aprendido',
      icon: 'emoji_events',
      color: 'gold',
      content: `
        <div class="level-9-container">
          <div class="level-9-section">
            <h2 class="level-9-title">Lo has logrado</h2>
            <p class="level-9-text">Felicidades. Llegaste al último nivel. Es hora de demostrar todo lo que aprendiste sobre Machine Learning en este viaje increíble.</p>
          </div>

          <div class="level-9-section">
            <h2 class="level-9-title">Todo lo que aprendiste</h2>
            <div class="level-9-cards">
              <div class="level-9-card">
                <p class="card-title">Qué es ML</p>
                <p class="card-text">Cómo funcionan las máquinas inteligentes.</p>
              </div>
              <div class="level-9-card">
                <p class="card-title">ML en tu vida</p>
                <p class="card-text">Dónde está escondido en tu teléfono e internet.</p>
              </div>
              <div class="level-9-card">
                <p class="card-title">Componentes</p>
                <p class="card-text">Entiendes cómo se arman las máquinas inteligentes.</p>
              </div>
              <div class="level-9-card">
                <p class="card-title">Imágenes</p>
                <p class="card-text">Cómo ven y reconocen las máquinas.</p>
              </div>
              <div class="level-9-card">
                <p class="card-title">Predicciones</p>
                <p class="card-text">Cómo predicen el futuro y toman decisiones.</p>
              </div>
              <div class="level-9-card">
                <p class="card-title">Datos</p>
                <p class="card-text">Entiendes que los datos son el corazón del ML.</p>
              </div>
              <div class="level-9-card">
                <p class="card-title">Futuro</p>
                <p class="card-text">Conoces las tendencias que vienen.</p>
              </div>
            </div>
          </div>

          <div class="level-9-section">
            <h2 class="level-9-title">Próximos pasos</h2>
            <div class="level-9-cards">
              <div class="level-9-card">
                <p class="card-title">Aprende Python</p>
                <p class="card-text">El lenguaje favorito para programar ML.</p>
              </div>
              <div class="level-9-card">
                <p class="card-title">Estudia Matemáticas</p>
                <p class="card-text">Álgebra lineal y cálculo para ML avanzado.</p>
              </div>
              <div class="level-9-card">
                <p class="card-title">Cursos Online</p>
                <p class="card-text">Plataformas como Coursera o Udacity.</p>
              </div>
              <div class="level-9-card">
                <p class="card-title">Crea Proyectos</p>
                <p class="card-text">Haz tus propias aplicaciones de IA.</p>
              </div>
            </div>
          </div>

          <p class="level-9-cta">El futuro de la tecnología está en tus manos. Demuestra que eres un experto.</p>
        </div>
      `,
      hasGame: true
    },
    {
      id: 10,
      title: 'Especialista en IA',
      description: 'Desafío final: Integración de conceptos',
      icon: 'star',
      color: 'teal',
      content: `
        <div class="level-10-container">
          <div class="level-10-section">
            <h2 class="level-10-title">¡Eres un especialista en IA!</h2>
            <p class="level-10-text">Felicidades. Completaste el curso de Machine Learning. Ahora eres un verdadero especialista en inteligencia artificial.</p>
          </div>

          <div class="level-10-section">
            <h2 class="level-10-title">Logros desbloqueados</h2>
            <div class="level-10-cards">
              <div class="level-10-card">
                <img src="/assets/images/1.png" alt="Insignia 1" class="level-10-badge" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><circle cx=%22100%22 cy=%22100%22 r=%2280%22 fill=%22%23FF6B6B%22/><text x=%22100%22 y=%22115%22 font-size=%2280%22 fill=%22white%22 text-anchor=%22middle%22>1</text></svg>'">
                <p class="card-title">Entiendes ML</p>
                <p class="card-text">Comprendiste qué es Machine Learning.</p>
              </div>
              <div class="level-10-card">
                <img src="/assets/images/2.png" alt="Insignia 2" class="level-10-badge" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><circle cx=%22100%22 cy=%22100%22 r=%2280%22 fill=%22%234ECDC4%22/><text x=%22100%22 y=%22115%22 font-size=%2280%22 fill=%22white%22 text-anchor=%22middle%22>2</text></svg>'">
                <p class="card-title">Ves ML en todo</p>
                <p class="card-text">Identificaste ML en la vida cotidiana.</p>
              </div>
              <div class="level-10-card">
                <img src="/assets/images/3.png" alt="Insignia 3" class="level-10-badge" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><circle cx=%22100%22 cy=%22100%22 r=%2280%22 fill=%22%2345B7D1%22/><text x=%22100%22 y=%22115%22 font-size=%2280%22 fill=%22white%22 text-anchor=%22middle%22>3</text></svg>'">
                <p class="card-title">Sabes cómo funciona</p>
                <p class="card-text">Entendiste cómo piensan las máquinas.</p>
              </div>
              <div class="level-10-card">
                <img src="/assets/images/4.png" alt="Insignia 4" class="level-10-badge" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><circle cx=%22100%22 cy=%22100%22 r=%2280%22 fill=%22%23FFA07A%22/><text x=%22100%22 y=%22115%22 font-size=%2280%22 fill=%22white%22 text-anchor=%22middle%22>4</text></svg>'">
                <p class="card-title">Visión de máquinas</p>
                <p class="card-text">Aprendiste reconocimiento de imágenes.</p>
              </div>
              <div class="level-10-card">
                <img src="/assets/images/5.png" alt="Insignia 5" class="level-10-badge" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><circle cx=%22100%22 cy=%22100%22 r=%2280%22 fill=%22%2398D8C8%22/><text x=%22100%22 y=%22115%22 font-size=%2280%22 fill=%22white%22 text-anchor=%22middle%22>5</text></svg>'">
                <p class="card-title">Predicción futura</p>
                <p class="card-text">Dominaste conceptos de predicción.</p>
              </div>
              <div class="level-10-card">
                <img src="/assets/images/6.png" alt="Insignia 6" class="level-10-badge" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><circle cx=%22100%22 cy=%22100%22 r=%2280%22 fill=%22%23F7DC6F%22/><text x=%22100%22 y=%22115%22 font-size=%2280%22 fill=%22white%22 text-anchor=%22middle%22>6</text></svg>'">
                <p class="card-title">Datos es poder</p>
                <p class="card-text">Reconociste la importancia de los datos.</p>
              </div>
              <div class="level-10-card">
                <img src="/assets/images/7.png" alt="Insignia 7" class="level-10-badge" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><circle cx=%22100%22 cy=%22100%22 r=%2280%22 fill=%22%23BB8FCE%22/><text x=%22100%22 y=%22115%22 font-size=%2280%22 fill=%22white%22 text-anchor=%22middle%22>7</text></svg>'">
                <p class="card-title">Ves el futuro</p>
                <p class="card-text">Conociste las tendencias de la IA.</p>
              </div>
            </div>
          </div>

          <div class="level-10-section">
            <h2 class="level-10-title">Tu certificado de experto</h2>
            <p class="level-10-text">Demostraste dedicación y comprensión profunda de Machine Learning. Este certificado acredita que eres experto en los fundamentos de inteligencia artificial.</p>
          </div>

          <div class="level-10-section">
            <h2 class="level-10-title">Lo que sigue</h2>
            <div class="level-10-cards">
              <div class="level-10-card">
                <p class="card-title">Plataformas</p>
                <p class="card-text">Kaggle, Google Colab, GitHub.</p>
              </div>
              <div class="level-10-card">
                <p class="card-title">Competencias</p>
                <p class="card-text">Desafíos de ML en línea.</p>
              </div>
              <div class="level-10-card">
                <p class="card-title">Open Source</p>
                <p class="card-text">Contribuye a proyectos de IA.</p>
              </div>
              <div class="level-10-card">
                <p class="card-title">Tus proyectos</p>
                <p class="card-text">Crea tus propias aplicaciones de ML.</p>
              </div>
            </div>
          </div>

          <p class="level-10-cta">Gracias por completar OVA Machine Learning. El futuro es tuyo.</p>
        </div>
      `,
      hasGame: false
    }
  ];

  constructor() { }

  getAllLevels(): Level[] {
    return this.levels;
  }

  getLevelContent(levelId: number): Level | undefined {
    return this.levels.find(level => level.id === levelId);
  }
}
