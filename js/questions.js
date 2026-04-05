const questions = [
  {
    question: 'En la educación superior es fundamental la construcción de conocimiento y éste se logra a partir del desarrollo de buenas:',
    answers: [
      { text: 'Clases', correct: false },
      { text: 'Relaciones', correct: true },
      { text: 'Investigaciones', correct: false },
      { text: 'Opiniones', correct: false },
    ]
  },
  {
    question: 'La entidad pública que lidera orienta y coordina la política nacional de Ciencia, Tecnología e Innovación:',
    answers: [
      { text: 'COLCIENCIAS', correct: true },
      { text: 'COLFUTURO', correct: false },
      { text: 'ICFES', correct: false },
      { text: 'FODESEP', correct: false },
    ]
  },
  {
    question: 'Las investigaciones e innovaciones que se realizan en el país deben permitir que:',
    answers: [
      { text: 'Puedan ser felices', correct: false },
      { text: 'Consuman tecnología', correct: false },
      { text: 'Se comprometan', correct: false },
      { text: 'Crezcan más y mejor', correct: true },
    ]
  },
  {
    question: 'Uno de los pilares de la universidad es:',
    answers: [
      { text: 'La ciencia', correct: false },
      { text: 'La tecnología', correct: false },
      { text: 'La innovación', correct: false },
      { text: 'La investigación', correct: true },
    ]
  },
  {
    question: 'La institución universitaria busca poner el conocimiento al servicio:',
    answers: [
      { text: 'Del hombre y la ciencia', correct: false },
      { text: 'Del estudiante y la ciencia', correct: false },
      { text: 'Del hombre y la sociedad', correct: true },
      { text: 'Del estudiante y la paz', correct: false },
    ]
  },
  {
    question: 'Busca garantizar un ambiente sostenible en el plano social y económico en el cual los grupos sociales puedan desarrollarse:',
    answers: [
      { text: 'Desarrollo humano', correct: false },
      { text: 'Desarrollo sostenible', correct: true },
      { text: 'Desarrollo ambiental', correct: false },
      { text: 'Desarrollo armónico', correct: false },
    ]
  },
  {
    question: 'La Universidad es generadora de debates académicos enmarcados en la búsqueda de soluciones a los problemas de la sociedad. Está alineada con:',
    answers: [
      { text: 'Políticas CTI', correct: true },
      { text: 'Estatutos orgánicos', correct: false },
      { text: 'Desarrollo sostenible', correct: false },
      { text: 'Min. Educación', correct: false },
    ]
  },
  {
    question: 'La palabra persona conlleva la idea de un ser pensante e inteligente, capaz de razón y reflexión... planteamiento de:',
    answers: [
      { text: 'Leibniz', correct: false },
      { text: 'Kant', correct: false },
      { text: 'Guardini', correct: false },
      { text: 'Cortina', correct: true },
    ]
  },
  {
    question: 'El proyecto de vida responde al:',
    answers: [
      { text: 'Cómo y al cuándo', correct: false },
      { text: 'Por qué y al para qué', correct: true },
      { text: 'Cómo y al para qué', correct: false },
      { text: 'Por qué y al cuándo', correct: false },
    ]
  },
  {
    question: 'Tres aspectos clave en un proyecto de vida son:',
    answers: [
      { text: 'Visión, misión, realidad', correct: true },
      { text: 'Planeación, visión, misión', correct: false },
      { text: 'Misión, expectativa, sueños', correct: false },
      { text: 'Visión, futuro, realidad', correct: false },
    ]
  },
  {
    question: 'Donde los individuos reciben los elementos básicos para realizar su proceso de socialización y los cimientos de su personalidad:',
    answers: [
      { text: 'La patria', correct: false },
      { text: 'La comunidad', correct: false },
      { text: 'La universidad', correct: false },
      { text: 'La familia', correct: true },
    ]
  },
  {
    question: 'Cuando se piensa más en el otro que en uno mismo... se está describiendo el valor de:',
    answers: [
      { text: 'Amistad', correct: true },
      { text: 'Lealtad', correct: false },
      { text: 'Trabajo', correct: false },
      { text: 'Justicia', correct: false },
    ]
  },
  {
    question: 'Uno de los retos de asumir la vida universitaria exitosa es partir del conocimiento de:',
    answers: [
      { text: 'Act. culturales', correct: false },
      { text: 'Historia institucional', correct: false },
      { text: 'Necesidades y oportunidades', correct: false },
      { text: 'Actitudes y competencias', correct: true },
    ]
  },
  {
    question: 'La UMNG ofrece una educación de calidad que el estudiante vivencia con:',
    answers: [
      { text: 'Alegría y compromiso', correct: true },
      { text: 'La investigación', correct: false },
      { text: 'Relación con el medio', correct: false },
      { text: 'Uso de la biblioteca', correct: false },
    ]
  },
  {
    question: 'Las funciones sustantivas de la Universidad son:',
    answers: [
      { text: 'Justicia, solidaridad', correct: false },
      { text: 'Estudio de problemas', correct: false },
      { text: 'Investigar y publicar', correct: false },
      { text: 'Docencia, investigación, extensión', correct: true },
    ]
  },
  {
    question: 'Cuando en la Universidad se vivencia un ambiente de solidaridad, respeto y participación... está influyendo en la relación:',
    answers: [
      { text: 'U. construcción', correct: false },
      { text: 'U. conocimiento', correct: false },
      { text: 'U. ciudadanía', correct: true },
      { text: 'U. tecnología', correct: false },
    ]
  },
  {
    question: 'Capacidad para la construcción y el ejercicio de la ciudadanía moderna. Este valor hace referencia a:',
    answers: [
      { text: 'Sentido crítico', correct: false },
      { text: 'Sentido ético', correct: true },
      { text: 'Sentido de pertenencia', correct: false },
      { text: 'Compromiso institucional', correct: false },
    ]
  },
  {
    question: 'En esta época de la educación superior aparece la investigación, el bienestar y los exámenes de admisión:',
    answers: [
      { text: 'Colonia', correct: false },
      { text: 'Años 60', correct: false },
      { text: 'República', correct: false },
      { text: 'Siglo XX', correct: true },
    ]
  },
  {
    question: 'La educación superior en Colombia se inicia en el periodo:',
    answers: [
      { text: 'República', correct: false },
      { text: 'Siglo XX', correct: false },
      { text: 'Colonial', correct: true },
      { text: 'Gran Colombia', correct: false },
    ]
  },
  {
    question: 'La Cátedra Neogranadina permitió aproximarse a la vida universitaria, dando a conocer:',
    answers: [
      { text: 'Costos y pagos', correct: false },
      { text: 'Contexto e historia universitaria', correct: true },
      { text: 'Universidades de Colombia', correct: false },
      { text: 'El estudiante y docente exitoso', correct: false },
    ]
  },
];

let currentQuestion = 0;

function getCurrentQuestion() {
  return questions[currentQuestion];
}

function nextQuestion() {
  currentQuestion = (currentQuestion + 1) % questions.length;
}