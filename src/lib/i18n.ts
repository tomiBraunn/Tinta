export type Lang = 'en' | 'es'

export const translations = {
  en: {
    'nav.explore': 'Explore',
    'nav.dashboard': 'Dashboard',
    'nav.new': '+ New',
    'nav.signOut': 'Sign out',
    'nav.signIn': 'Sign in',
    'nav.signUp': 'Sign up',

    'home.eyebrow': 'Real-time results',
    'home.tagline':
      'Create polls, share the link and watch results update live. No sign-up required to vote.',
    'home.ctaStart': 'Get started free',
    'home.ctaBrowse': 'Browse public polls',
    'home.feat1Title': 'Easy to create',
    'home.feat1Desc': 'Create your poll with the options you want in seconds',
    'home.feat2Title': 'Anonymous voting',
    'home.feat2Desc': 'Anyone can vote without an account, just with the link',
    'home.feat3Title': 'Live results',
    'home.feat3Desc': 'Charts update automatically as votes come in',

    'auth.signIn': 'Sign in',
    'auth.signUp': 'Sign up',
    'auth.welcomeBack': 'Welcome back',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.signingIn': 'Signing in...',
    'auth.noAccount': "Don't have an account?",
    'auth.createAccount': 'Create account',
    'auth.startCreating': 'Start creating polls',
    'auth.username': 'Username',
    'auth.creatingAccount': 'Creating account...',
    'auth.haveAccount': 'Already have an account?',

    'dash.title': 'Dashboard',
    'dash.polls': 'Polls',
    'dash.options': 'Options',
    'dash.votes': 'Votes',
    'dash.newPoll': '+ New poll',
    'dash.explore': 'Explore polls',
    'dash.yourPolls': 'Your polls',
    'dash.empty': "You haven't created any polls yet",
    'dash.createFirst': 'Create your first poll',

    'polls.title': 'Polls',
    'polls.active': '{count} active',
    'polls.empty': 'No polls yet',
    'polls.emptyHint': 'Create the first one',

    'create.title': 'Create poll',
    'create.subtitle': 'Fill in the details to create your poll',
    'create.pollTitle': 'Title',
    'create.titlePlaceholder': "e.g. What's your favorite language?",
    'create.description': 'Description',
    'create.descPlaceholder': 'Tell us what your poll is about...',
    'create.options': 'Options',
    'create.optionsPlaceholder': 'JavaScript, Python, Rust, Go',
    'create.commaSeparated': 'Separated by commas',
    'create.allowMultiple': 'Allow multiple votes',
    'create.allowMultipleHint': 'Voters can pick more than one option',
    'create.requireName': 'Ask voters for their name',
    'create.nameVisibility': 'Name visibility',
    'create.namesPublic': 'Public — everyone sees who voted',
    'create.namesAdmin': 'Admin only — only you can see them',
    'create.closesAt': 'Close voting on (optional)',
    'create.guestNotice':
      'You are creating this poll as a guest: it will not appear on the public list and will be deleted after 7 days. Sign in to publish polls.',
    'create.creating': 'Creating poll...',
    'create.submit': 'Create poll',

    'poll.anonymous': 'Anonymous',
    'poll.multiple': 'Multiple choice',
    'poll.single': 'Single choice',
    'poll.voteOne': '{count} vote',
    'poll.votes': '{count} votes',
    'poll.voted': '✔ You voted — live results',
    'poll.selectOne': 'Pick an option:',
    'poll.selectMany': 'Select one or more options:',
    'poll.voting': 'Voting...',
    'poll.vote': 'Vote',
    'poll.voteError': 'Failed to vote',
    'poll.alreadyVoted': 'You already voted in this poll',
    'poll.closed': 'Voting closed',
    'poll.closesOn': 'Closes on {date}',
    'poll.yourName': 'Your name',
    'poll.namePlaceholder': 'e.g. Ana',
    'poll.nameRequired': 'Please enter your name to vote',
    'poll.voters': 'Voters',
    'poll.namesAdminOnly': 'Voter names are only visible to the admin',

    'card.options': '{count} opt.',
    'card.multiple': 'Multiple choice',
    'card.single': 'Single choice',
    'card.closed': 'Closed',

    'chart.noVotes': 'No votes yet',
    'chart.beFirst': 'Be the first to vote',
    'chart.votes': 'votes',
  },
  es: {
    'nav.explore': 'Explorar',
    'nav.dashboard': 'Dashboard',
    'nav.new': '+ Nueva',
    'nav.signOut': 'Salir',
    'nav.signIn': 'Ingresar',
    'nav.signUp': 'Registrarse',

    'home.eyebrow': 'Resultados en tiempo real',
    'home.tagline':
      'Creá encuestas, compartí el link y mirá los resultados actualizarse en vivo. Sin registro para votar.',
    'home.ctaStart': 'Empezar gratis',
    'home.ctaBrowse': 'Ver encuestas públicas',
    'home.feat1Title': 'Fácil de crear',
    'home.feat1Desc': 'En segundos creás tu encuesta con las opciones que quieras',
    'home.feat2Title': 'Voto anónimo',
    'home.feat2Desc': 'Cualquiera puede votar sin registro, solo con el link',
    'home.feat3Title': 'Resultados en vivo',
    'home.feat3Desc': 'Los gráficos se actualizan automáticamente al recibir votos',

    'auth.signIn': 'Iniciar sesión',
    'auth.signUp': 'Registrate',
    'auth.welcomeBack': 'Bienvenido de vuelta',
    'auth.email': 'Email',
    'auth.password': 'Contraseña',
    'auth.signingIn': 'Ingresando...',
    'auth.noAccount': '¿No tenés cuenta?',
    'auth.createAccount': 'Crear cuenta',
    'auth.startCreating': 'Empezá a crear encuestas',
    'auth.username': 'Usuario',
    'auth.creatingAccount': 'Registrando...',
    'auth.haveAccount': '¿Ya tenés cuenta?',

    'dash.title': 'Panel de control',
    'dash.polls': 'Encuestas',
    'dash.options': 'Opciones',
    'dash.votes': 'Votos',
    'dash.newPoll': '+ Nueva encuesta',
    'dash.explore': 'Explorar encuestas',
    'dash.yourPolls': 'Tus encuestas',
    'dash.empty': 'Todavía no creaste ninguna encuesta',
    'dash.createFirst': 'Crear tu primera encuesta',

    'polls.title': 'Encuestas',
    'polls.active': '{count} activas',
    'polls.empty': 'No hay encuestas todavía',
    'polls.emptyHint': 'Creá la primera',

    'create.title': 'Crear encuesta',
    'create.subtitle': 'Completá los datos para crear tu encuesta',
    'create.pollTitle': 'Título',
    'create.titlePlaceholder': 'ej. ¿Cuál es tu lenguaje favorito?',
    'create.description': 'Descripción',
    'create.descPlaceholder': 'Contale de qué trata tu encuesta...',
    'create.options': 'Opciones',
    'create.optionsPlaceholder': 'JavaScript, Python, Rust, Go',
    'create.commaSeparated': 'Separadas por coma',
    'create.allowMultiple': 'Permitir voto múltiple',
    'create.allowMultipleHint': 'Los votantes podrán elegir más de una opción',
    'create.requireName': 'Pedir el nombre a los votantes',
    'create.nameVisibility': 'Visibilidad de los nombres',
    'create.namesPublic': 'Público — todos ven quién votó',
    'create.namesAdmin': 'Solo admin — solo vos los ves',
    'create.closesAt': 'Cerrar votación el (opcional)',
    'create.guestNotice':
      'Estás creando esta encuesta como invitado: no aparecerá en la lista pública y se borrará a los 7 días. Iniciá sesión para publicar encuestas.',
    'create.creating': 'Creando encuesta...',
    'create.submit': 'Crear encuesta',

    'poll.anonymous': 'Anónimo',
    'poll.multiple': 'Opción múltiple',
    'poll.single': 'Una opción',
    'poll.voteOne': '{count} voto',
    'poll.votes': '{count} votos',
    'poll.voted': '✔ Has votado — resultados en vivo',
    'poll.selectOne': 'Elegí una opción:',
    'poll.selectMany': 'Seleccioná una o más opciones:',
    'poll.voting': 'Votando...',
    'poll.vote': 'Votar',
    'poll.voteError': 'Error al votar',
    'poll.alreadyVoted': 'Ya votaste en esta encuesta',
    'poll.closed': 'Votación cerrada',
    'poll.closesOn': 'Cierra el {date}',
    'poll.yourName': 'Tu nombre',
    'poll.namePlaceholder': 'ej. Ana',
    'poll.nameRequired': 'Ingresá tu nombre para votar',
    'poll.voters': 'Votantes',
    'poll.namesAdminOnly': 'Los nombres de los votantes solo los ve el admin',

    'card.options': '{count} opc.',
    'card.multiple': 'Voto múltiple',
    'card.single': 'Voto único',
    'card.closed': 'Cerrada',

    'chart.noVotes': 'Sin votos todavía',
    'chart.beFirst': 'Sé el primero en votar',
    'chart.votes': 'votos',
  },
} as const

export type TranslationKey = keyof typeof translations.en
export type TranslationDict = Record<TranslationKey, string>

export function detectLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  return (navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en'
}

export type TranslationVars = Record<string, string | number>

export function interpolate(template: string, vars?: TranslationVars): string {
  if (!vars) return template
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    key in vars ? String(vars[key]) : match
  )
}
