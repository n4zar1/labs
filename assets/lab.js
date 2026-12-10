// Shared lab engine: catalog, progress (per-browser), answer checking.
const LABS = [
  {id: 'dominio-falso', ic: '🎣', title: 'Caza el dominio falso', desc: 'Ocho enlaces de un banco ficticio. Algunos son legítimos y otros son trampas de phishing. ¿Los distingues?', level: 'Fácil', lvl: 'easy', mins: 5, video: 'El detalle que delata una web falsa', cat: 'phishing', pub: '2026-10-14T13:00:00+02:00'},
  {id: 'metadatos', ic: '📍', title: 'Lo que dice tu foto', desc: 'Analiza los metadatos EXIF de una foto publicada y descubre dónde, cuándo y con qué se hizo.', level: 'Fácil', lvl: 'easy', mins: 8, video: 'Tu foto dice dónde vives', cat: 'movil', pub: '2026-10-14T13:00:00+02:00'},
  {id: 'quien-ha-entrado', ic: '🪟', title: '¿Quién ha entrado en el PC?', desc: 'Investiga el registro de seguridad de un Windows comprometido: el ataque, la entrada y la puerta trasera.', level: 'Medio', lvl: 'mid', mins: 15, video: '¿Alguien ha entrado en tu PC?', cat: 'incidentes', pub: '2026-10-14T13:00:00+02:00'},
  {id: 'relleno-credenciales', ic: '🔓', title: 'Relleno de credenciales', desc: 'El registro de accesos de una tienda online muestra un ataque automatizado. Descubre qué cuentas cayeron.', level: 'Medio', lvl: 'mid', mins: 15, video: 'Tu contraseña está a la venta', cat: 'phishing', pub: '2026-10-14T13:00:00+02:00'},
  {id: 'engana-la-ia', ic: '🤖', title: 'Engaña a la IA', desc: 'Consigue que la IA de compras de una empresa te adjudique un contrato con texto invisible. Después, caza las órdenes ocultas en cinco correos.', level: 'Medio', lvl: 'mid', mins: 15, video: 'Conseguí un contrato millonario engañando a su IA', cat: 'ia', pub: '2026-10-14T21:00:00+02:00'},
  {id: 'red-gemela', ic: '🛜', title: 'Encuentra la red gemela', desc: 'Un Wi-Fi gratis de aeropuerto con trampa: encuentra la antena gemela, cuenta las contraseñas robadas por su portal falso y descubre qué tráfico vio el atacante.', level: 'Medio', lvl: 'mid', mins: 15, video: 'Este Wi-Fi gratis del aeropuerto lo creé yo', cat: 'redes', pub: '2026-10-15T19:30:00+02:00'},
  {id: 'camara-vulnerable', ic: '📷', title: 'Encuentra la cámara vulnerable', desc: 'Un buscador de dispositivos tipo Shodan, el router de una familia y el registro de su cámara: encuentra la cámara abierta, el puerto que la expone y al intruso.', level: 'Medio', lvl: 'mid', mins: 15, video: 'Tu cámara puede salir en este buscador', cat: 'redes', pub: '2026-10-16T19:30:00+02:00'},
  {id: 'app-espia', ic: '📱', title: 'Encuentra la app espía', desc: 'Un Android con una app espía oculta: revisa la actividad, las apps y los permisos especiales, encuentra cuándo y cómo la instalaron y qué debe hacer su dueña sin ponerse en riesgo.', level: 'Medio', lvl: 'mid', mins: 15, video: '¿Te espían el móvil?', cat: 'movil', pub: '2026-10-17T19:30:00+02:00'},
  {id: 'kill-chain', ic: '⛓️', title: 'Ordena el ataque', desc: 'Nueve pistas desordenadas de un ataque de ransomware a una empresa ficticia: colócalas en las 7 fases de la Cyber Kill Chain y descubre dónde se podía haber cortado.', level: 'Fácil', lvl: 'easy', mins: 10, video: '¿Cómo se hackea una empresa?', cat: 'incidentes', pub: '2026-10-18T19:30:00+02:00'},
  {id: 'arranque-oculto', ic: '🔁', title: 'Caza el arranque oculto', desc: 'Un portátil que vuelve a infectarse después de cada limpieza: revisa los programas de inicio, las tareas programadas y las firmas, y descubre qué lo resucita y cómo entró.', level: 'Medio', lvl: 'mid', mins: 15, video: '¿Qué se enciende con tu PC?', cat: 'incidentes', pub: '2026-10-19T19:30:00+02:00'},
  {id: 'ventilador-teclado', ic: '🌀', title: 'El ventilador que teclea solo', desc: 'Un ventilador USB regalado que Windows reconoce como teclado: revisa los dispositivos nuevos, los teclados, RunMRU y PowerShell, y descubre qué escribió y qué dejó instalado.', level: 'Medio', lvl: 'mid', mins: 15, video: 'El ventilador USB que teclea solo', cat: 'incidentes', pub: '2026-10-20T19:30:00+02:00'},
  {id: 'windows-sin-clave', ic: '🔐', title: 'El portátil sin contraseña', desc: 'Alguien entró en el portátil de Marta sin saber su contraseña: revisa el cifrado de los equipos, el registro de seguridad y los archivos abiertos, y descubre qué hizo.', level: 'Medio', lvl: 'mid', mins: 15, video: '¿Pueden entrar en tu Windows sin tu contraseña?', cat: 'incidentes', pub: '2026-10-21T19:30:00+02:00'},
  {id: 'garaje-comunidad', ic: '🐬', title: 'El garaje de la comunidad', desc: 'Entraron en el garaje sin mando y un vecino vio un aparatito naranja con un delfín: revisa el receptor, el lector del portal, la SD del Flipper y el coche, y descubre qué abrió de verdad.', level: 'Medio', lvl: 'mid', mins: 15, video: '¿Un Flipper Zero abre tu coche?', cat: 'redes', pub: '2026-10-22T19:30:00+02:00'},
  {id: 'captcha-ofuscado', ic: '🤖', title: 'El captcha de la clínica', desc: 'La recepcionista de una clínica siguió los pasos de un «No soy un robot» y esa noche entraron en el correo: revisa RunMRU, el evento 4104 y el router, y descubre qué pegó y adónde fueron los datos.', level: 'Medio', lvl: 'mid', mins: 15, video: 'Este «No soy un robot» te hackea', cat: 'incidentes', pub: '2026-10-23T19:30:00+02:00'},
  {id: 'libreta-dns', ic: '📒', title: 'La libreta que no se borra', desc: 'Lucía borró el historial y su portátil sigue raro: lee la caché DNS de Windows, cruza las conexiones abiertas y el historial de Edge, y descubre con quién habla su PC sin preguntarle.', level: 'Medio', lvl: 'mid', mins: 12, video: '¿A qué webs se ha conectado tu PC?', cat: 'incidentes', pub: '2026-10-24T19:30:00+02:00'},
  {id: 'pc-desbloqueado', ic: '🔓', title: '¿Quién usó el PC de Nuria?', desc: 'Mientras Nuria comía, alguien desbloqueó su PC y mandó las nóminas por correo: revisa los eventos 4624, 4800 y 107, los tornos de la planta y su Outlook, y descubre cuándo, cómo y quién.', level: 'Medio', lvl: 'mid', mins: 15, video: '¿Alguien ha usado tu PC mientras no estabas?', cat: 'incidentes', pub: '2026-10-25T19:30:00+01:00'},
  {id: 'foto-borrada', ic: '💾', title: 'La tarjeta formateada', desc: 'Álex formateó la SD de su cámara antes de venderla: abre sus bytes, busca la firma de las fotos y recupera lo que «había borrado», DNI incluido.', level: 'Fácil', lvl: 'easy', mins: 10, video: 'Lo formateaste… y tus fotos siguen ahí', cat: 'movil', pub: '2026-10-26T19:30:00+01:00'},
  {id: 'de-donde-vino', ic: '📥', title: '¿De dónde vino?', desc: 'Al antivirus le saltó una descarga y Pablo no sabe de dónde la bajó: lee la etiqueta oculta de sus seis descargas, cruza el aviso y su correo, y descubre de qué web salió.', level: 'Medio', lvl: 'mid', mins: 10, video: '¿De qué web salió este virus?', cat: 'incidentes', pub: '2026-10-27T19:30:00+01:00'},
  {id: 'proceso-impostor', ic: '🦠', title: '¿Cuál es el impostor?', desc: 'Un portátil lento y un antivirus que dice «Sin amenazas»: lee el árbol de procesos de Process Explorer, su ruta, su firma y VirusTotal, y descubre qué svchost.exe no es de Windows, quién lo lanzó y con quién habla.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Este svchost no es de Windows', cat: 'incidentes', pub: '2026-10-28T19:30:00+01:00'},
  {id: 'comentario-trampa', ic: '💬', title: 'Caza el comentario trampa', desc: 'Un foro de recetas donde roban cuentas sin contraseña: encuentra el comentario que es un XSS, la regla del WAF que lo vio y por qué no lo paró, adónde fueron las cookies y qué arreglo cierra el agujero.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Esto no es un comentario: es un programa (XSS)', cat: 'web', pub: '2026-11-02T19:30:00+01:00'},
  {id: 'cambia-un-numero', ic: '🧾', title: 'Cambia un número', desc: 'Una tienda online donde cambiando el número de la factura sale la de otra persona: encuentra quién enumeró las facturas, cuántas se llevó, qué comprobación falta en el código y qué arreglo lo cierra de verdad.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Cambié un 4 por un 5… y vi la factura de otra persona (IDOR)', cat: 'web', pub: '2026-11-03T19:30:00+01:00'},
  {id: 'capa-invisible', ic: '🪟', title: 'La capa invisible', desc: 'Varios clientes de un banco hicieron una transferencia de 500 € sin querer tras pulsar «Ver vídeo» en una web de premios: encuentra la web cebo, quién cayó, la cabecera que faltaba y el arreglo que lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Pulsaste «Ver vídeo»… pero ese botón no era el que viste (clickjacking)', cat: 'web', pub: '2026-11-04T19:30:00+01:00'},
  {id: 'formulario-oculto', ic: '📨', title: 'El formulario oculto', desc: 'A varios clientes de un banco les cambiaron el correo mientras miraban una web de ofertas, sin pulsar nada: encuentra la web trampa, a cuántos afectó, por qué viajó la cookie y qué arreglo lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'No has pulsado nada… y tu contraseña ya no es tuya (CSRF)', cat: 'web', pub: '2026-11-05T19:30:00+01:00'},
  {id: 'sube-una-carpeta', ic: '📂', title: 'Sube una carpeta', desc: 'Una web de descargas que sirve archivos por su nombre y alguien se llevó la contraseña de la base de datos: encuentra quién salió de la carpeta, cómo se saltó el filtro, qué archivo se llevó y qué arreglo lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Tres caracteres… y la web me dio sus contraseñas (path traversal)', cat: 'web', pub: '2026-11-06T19:30:00+01:00'},
  {id: 'enlace-del-banco', ic: '🔗', title: 'El enlace del banco', desc: 'Un correo de «TuBanco» con un enlace que empieza de verdad por el dominio del banco y acaba en un login falso: encuentra adónde llevaba, qué parámetro lo decidía, a cuántos clientes engañó, quién entró en sus cuentas y qué arreglo cierra la redirección abierta.', level: 'Medio', lvl: 'mid', mins: 12, video: 'El enlace era de tu banco… y aun así te robaron (redirección abierta)', cat: 'web', pub: '2026-11-07T19:30:00+01:00'},
  {id: 'frase-trampa', ic: '💬', title: 'La frase trampa', desc: 'Un servidor de Minecraft que se pone lentísimo después de dos mensajes raros en el chat (Log4Shell): encuentra la frase trampa, el disfraz que se saltó el filtro, adónde llamó el servidor, qué instaló el atacante y qué arreglo lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Una frase en un chat… y el servidor era suyo (Log4Shell)', cat: 'web', pub: '2026-11-08T19:30:00+01:00'},
  {id: 'cookie-robada', ic: '🍪', title: 'La cookie robada', desc: 'Entraron en la cuenta de Ana sin su contraseña ni su código y pidieron a un proveedor que pagara en otra cuenta: encuentra la web falsa, desde dónde se inició sesión de verdad, la sesión robada y su viaje imposible, la alerta que saltó y el arreglo que echa al atacante.', level: 'Medio', lvl: 'mid', mins: 12, video: 'No sabían tu contraseña. Ni tu código. Y entraron (robo de la cookie de sesión)', cat: 'web', pub: '2026-11-12T19:30:00+01:00'},
  {id: 'foto-de-perfil', ic: '🖼️', title: 'La foto de perfil', desc: 'La web de una protectora donde una «foto de perfil» resultó ser una puerta trasera (subida de archivos sin restricciones): encuentra el archivo trampa, quién lo subió, por qué pasó el filtro, qué ejecutó el servidor, qué se llevó y qué arreglo lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Esto no es una foto de perfil. Es una puerta trasera (subida de archivos)', cat: 'web', pub: '2026-11-11T19:30:00+01:00'},
  {id: 'llave-en-el-codigo', ic: '🔑', title: 'La llave en el código', desc: 'Una tienda online subió su código a GitHub con la clave de AWS dentro y el programador la «borró» con otro commit: encuentra el archivo y el commit, cuánto tardaron en usarla, desde dónde, qué intentaron crear, qué se llevaron pese a la cuarentena y qué se hace primero.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Subió su código a GitHub… y con él, la llave de la empresa (secretos expuestos)', cat: 'web', pub: '2026-11-14T19:30:00+01:00'},
  {id: 'xml-trampa', ic: '📄', title: 'El XML trampa', desc: 'Una tienda online que importa pedidos en XML y catálogos en Word, y alguien se llevó su configuración con las claves (XXE): encuentra el archivo trampa, qué leyó el servidor, por qué el WAF no lo paró, a qué máquina interna llamó y qué arreglo lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Subí un archivo de texto… y me devolvió las contraseñas del servidor (XXE)', cat: 'web', pub: '2026-11-15T19:30:00+01:00'},
  {id: 'punto-y-coma', ic: '⌨️', title: 'El punto y coma', desc: 'Un panel de diagnóstico que hace ping a la IP que escribes y un servidor que empezó a obedecer a un desconocido (inyección de comandos): encuentra quién escribió el punto y coma, qué órdenes ejecutó el servidor y con qué usuario, por qué el WAF no lo paró, qué se descargó y qué arreglo lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Escribí un punto y coma… y el servidor me obedeció (inyección de comandos)', cat: 'web', pub: '2026-11-10T19:30:00+01:00'},
  {id: 'pase-de-admin', ic: '🎫', title: 'El pase de admin', desc: 'Una tienda online donde una clienta pasó a ser administradora cambiando una palabra de su token de sesión (JWT manipulado): descodifica el token, descubre qué cambiaron, por qué el servidor se lo creyó, desde dónde, qué borraron y qué arreglo lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Cambié una palabra en mi sesión… y era administrador (JWT manipulado)', cat: 'web', pub: '2026-11-13T19:30:00+01:00'},
  {id: 'pide-una-foto', ic: '🖼️', title: 'Pide una foto', desc: 'Una tienda de fotos que imprime la foto del enlace que le pegas y a la que alguien le sacó las claves de su servidor en la nube (SSRF): encuentra quién pidió una dirección interna, cómo se saltó el filtro, qué credenciales se llevó, qué descargó con ellas y qué arreglo lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Le pedí a la web una foto… y me dio las claves de su servidor (SSRF)', cat: 'web', pub: '2026-11-09T19:30:00+01:00'},
  {id: 'antes-del-cifrado', ic: '🧨', title: 'Antes del cifrado', desc: 'Un ransomware cifró el PC de contabilidad de una empresa ficticia: encuentra en Sysmon y en el registro de Seguridad las tres señales que dejó antes de cifrar (copias de sombra, recuperación y registros borrados), quién las lanzó, cuánto tiempo hubo para cortarlo y qué hacer.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Antes de cifrarlo todo, el ransomware hace estas tres cosas', cat: 'incidentes', pub: '2026-11-19T19:30:00+01:00'},
  {id: 'login-sin-clave', ic: '💉', title: 'El login sin clave', desc: 'Alguien entró como administrador en el login de una tienda online sin saber la contraseña (inyección SQL): lee el access.log y el WAF como un analista SOC y averigua desde dónde, qué escribió, con qué herramienta siguió, qué pidió con UNION, por qué el WAF no lo paró y qué arreglo lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'No sabía su contraseña. Escribí esto… y entré como administrador (inyección SQL)', cat: 'web', pub: '2026-11-16T19:30:00+01:00'},
  {id: 'arbol-de-procesos', ic: '🌳', title: 'El hijo de Word', desc: 'Ana abrió una «factura» en Word, pulsó «Habilitar contenido» y el antivirus no dijo nada: lee el árbol de procesos en Sysmon y en el evento 4688 como un analista SOC, separa el hijo normal del malicioso, descodifica la orden escondida, encuentra lo que se descargó y qué lo habría parado.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Esto no es Word. Es un virus. Y tu antivirus no lo vio', cat: 'incidentes', pub: '2026-11-17T19:30:00+01:00'},
  {id: 'la-301', ic: '🖥️', title: 'La 301', desc: 'Un servidor con el Escritorio remoto abierto a internet recibe 300 contraseñas en una noche y la 301 entra: lee los eventos 4625, 4624, 4720 y 4732 como un analista SOC, descubre desde dónde, por qué salen como tipo 3, qué cuenta cayó, qué hizo el atacante después y qué lo habría evitado.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Esta noche alguien probó 300 contraseñas en este ordenador. La 301 funcionó', cat: 'incidentes', pub: '2026-11-18T19:30:00+01:00'},
  {id: 'primer-reto', ic: '🎯', title: 'Tu primer reto SOC', desc: 'Seis registros de inicio de sesión y procesos de una empresa ficticia, y uno es un intruso: cruza la hora, el usuario, la IP de origen y el proceso padre como un analista SOC, descubre cuál es, por qué los otros cinco son normales y qué harías primero.', level: 'Fácil', lvl: 'easy', mins: 8, video: 'Uno de estos seis registros es un intruso. Tienes diez segundos', cat: 'incidentes', pub: '2026-11-22T19:30:00+01:00'},
  {id: 'aprobar-a-las-2', ic: '📲', title: 'Aprobar a las 2', desc: 'Nueve avisos de inicio de sesión de madrugada y al décimo, «Aprobar» (fatiga de MFA): lee los inicios de sesión de Entra ID como un analista SOC, descubre cuántas veces dijo que no, desde dónde y a qué hora entró el atacante, qué la convenció, qué dejó para volver y qué lo habría parado.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Te llegan nueve avisos a las dos de la mañana. Al décimo, pulsas Aprobar (fatiga de MFA)', cat: 'incidentes', pub: '2026-11-21T19:30:00+01:00'},
  {id: 'un-solo-login', ic: '🔑', title: 'Un solo login', desc: 'Alguien vende la base de clientes de una librería ficticia en un foro, siempre escondido tras VPN o Tor… casi siempre: encuentra el único inicio de sesión que no encaja, crúzalo con los registros de la empresa (IP, hora y navegador) como un analista SOC, descubre quién exportó los datos y qué alerta lo habría cortado.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Una de estas líneas llevó al FBI hasta la casa de un hacker', cat: 'incidentes', pub: '2026-11-20T19:30:00+01:00'},
  {id: 'reto-procesos', ic: '🦠', title: 'Reto 3: ¿cuál es el virus?', desc: 'Cinco procesos de Windows en el portátil de una empresa ficticia, y uno es un virus disfrazado: compara su nombre, su carpeta, su proceso padre y su firma con la ficha de lo normal, descubre cuál es, por qué los otros cuatro no lo son y qué harías primero.', level: 'Fácil', lvl: 'easy', mins: 10, video: 'Uno de estos cinco procesos es un virus. Tienes diez segundos', cat: 'incidentes', pub: '2026-11-29T19:30:00+01:00'},
  {id: 'xss-comentario', ic: '⭐', title: 'La reseña de cinco estrellas', desc: 'Una reseña de cinco estrellas en una tienda online ficticia se llevó la sesión de quien la leía (XSS): encuentra la reseña trampa y adónde llamaba, por qué el WAF no la paró, desde dónde usaron la sesión robada sin contraseña ni 2FA, a cuántos clientes afectó y qué arreglo lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'No sabía tu contraseña. Dejé un comentario… y entré en tu cuenta (XSS)', cat: 'web', pub: '2026-11-26T19:30:00+01:00'},
  {id: 'reto-cabecera', ic: '📧', title: 'Reto 2: la cabecera del correo', desc: 'Un correo que parece de tu banco y las seis líneas de su cabecera, y una lo delata: lee Return-Path, Received, From y Authentication-Results como un analista SOC, descubre qué dicen de verdad SPF, DKIM y DMARC, por qué las otras cinco no prueban nada y qué harías.', level: 'Fácil', lvl: 'easy', mins: 10, video: 'Este correo parece de tu banco. Una sola línea dice que no. ¿La encuentras?', cat: 'phishing', pub: '2026-11-25T19:30:00+01:00'},
  {id: 'una-llamada', ic: '📞', title: 'Una llamada', desc: 'Un falso «soporte técnico» llama por un fallo de la VPN y al día siguiente cuatro cuentas verificadas de una red social ficticia piden bitcoin (como en el hackeo de Twitter de 2020): cruza avisos, proxy, inicios de sesión y la auditoría del panel interno como un analista SOC, descubre quién cayó, cómo pasaron el doble factor, qué cuentas tocaron y qué lo habría frenado.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Tenía 17 años. Con unas llamadas de teléfono, tomaron la cuenta de Obama', cat: 'incidentes', pub: '2026-11-27T19:30:00+01:00'},
  {id: 'orden-en-tu-nombre', ic: '🏦', title: 'La orden en tu nombre', desc: 'A varios clientes de un banco ficticio les cambiaron el correo mientras miraban una web de sorteos y luego les robaron la cuenta con «he olvidado mi contraseña» (CSRF): encuentra la web trampa, la cadena del robo, el cambio legítimo que no es ataque, por qué viajó la cookie y qué arreglo lo cierra.', level: 'Medio', lvl: 'mid', mins: 12, video: 'No pulsaste nada en tu banco. Pero tu banco recibió una orden tuya (CSRF)', cat: 'web', pub: '2026-11-28T19:30:00+01:00'},
  {id: 'reto-conexiones', ic: '📡', title: 'Reto SOC: el programa que llama a casa', desc: 'Seis conexiones de red de un PC de una empresa ficticia (Sysmon, evento 3) y una es un programa que llama a casa cada minuto: cruza el programa, su carpeta, el destino y las horas como un analista SOC, descubre cuál es, por qué las otras cinco son normales y qué harías primero.', level: 'Fácil', lvl: 'easy', mins: 10, video: 'Una de estas seis conexiones es un intruso. Tienes diez segundos', cat: 'incidentes', pub: '2026-12-12T19:30:00+01:00'},
  {id: 'ransomware-hora-a-hora', ic: '🏢', title: 'Ransomware hora a hora', desc: 'Un ransomware cifró de madrugada una empresa ficticia sin abrir la puerta: reconstruye la noche con los eventos 4624 tipo 10, 7045 y Sysmon 1, separa lo legítimo (la VPN, el agente de copias) de lo malicioso y decide en qué planta se podía parar.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Un ransomware acaba de entrar en tu empresa. Y no ha usado la puerta', cat: 'incidentes', pub: '2026-12-10T19:30:00+01:00'},
  {id: 'codigo-dispositivo', ic: '🔢', title: 'El código de la reunión', desc: 'Una empleada de una empresa ficticia escribe «el código de la reunión de Teams» en la web real de Microsoft y alguien se queda su sesión (phishing con código de dispositivo): cruza el mensaje, los inicios de sesión de Entra ID (deviceCode) y la auditoría del buzón, separa el uso legítimo de la tele de la sala, descubre desde dónde usaron la cuenta y qué la corta.', level: 'Medio', lvl: 'mid', mins: 12, video: 'La web era de Microsoft. La de verdad. Y aun así entré en tu cuenta', cat: 'phishing', pub: '2026-12-11T19:30:00+01:00'},
  {id: 'huella-hash', ic: '🧬', title: 'La huella que abre puertas', desc: 'Alguien abrió los despachos de una empresa ficticia y llegó al controlador de dominio sin saber ninguna contraseña (pass-the-hash): cruza los 4624 por red con NTLM, el tipo 9 del portátil de origen y el inventario, separa la impresora que solo sabe NTLM y decide qué lo habría parado.', level: 'Medio', lvl: 'mid', mins: 12, video: 'No sabía tu contraseña. Y aun así abrí todos los despachos de tu empresa', cat: 'incidentes', pub: '2026-12-14T19:30:00+01:00'},
  {id: 'anuncio-falso', ic: '🎯', title: 'El anuncio falso', desc: 'Una empleada de una empresa ficticia busca un programa, pulsa el primer resultado (un anuncio falso) y el instalador funciona… pero trae algo más: sigue el rastro con Sysmon 22, el Zone.Identifier y Sysmon 1 y 7, separa la descarga buena de su compañero y el PowerShell legítimo del inventario, y descubre qué lo habría evitado.', level: 'Fácil', lvl: 'easy', mins: 10, video: 'Buscas un programa en Google y pulsas el primer resultado: un anuncio falso', cat: 'incidentes', pub: '2026-12-16T19:30:00+01:00'},
  {id: 'reto-cuentas', ic: '👤', title: 'Reto SOC: la cuenta que no debería existir', desc: 'Seis cuentas de Windows cambiaron en 24 horas en el controlador de dominio de una empresa ficticia (eventos 4720, 4732, 4724, 4725 y 4722) y una no debería existir: cruza la hora, el evento, quién lo hizo y el grupo como un analista SOC, descubre cuál es, por qué las otras cinco son normales y desde dónde la crearon.', level: 'Fácil', lvl: 'easy', mins: 10, video: 'Una de estas seis cuentas de Windows no debería existir. Tienes diez segundos', cat: 'incidentes', pub: '2026-12-15T19:30:00+01:00'},
  {id: 'duplicado-sim', ic: '📵', title: 'Sin servicio: el duplicado de SIM', desc: 'Una clienta de un banco ficticio se queda «Sin servicio» y a los pocos minutos alguien entra en su cuenta con el código por SMS: cruza la API SIM Swap de la operadora, los inicios de sesión y los cambios de la cuenta, separa el cambio de móvil legítimo del fraude y decide qué lo habría parado.', level: 'Fácil', lvl: 'easy', mins: 10, video: 'Tu móvil dice «Sin servicio». Y ahora mismo, otra persona recibe tus SMS', cat: 'movil', pub: '2026-12-13T19:30:00+01:00'},
  {id: 'kerberoasting', ic: '🎫', title: 'El ticket que se rompe en casa', desc: 'Alguien pidió de madrugada los tickets de varias cuentas de servicio de una empresa ficticia y después entró en la base de datos con una de ellas (Kerberoasting): cruza los 4769 con cifrado RC4 (0x17), el inventario de cuentas con SPN y los 4624 de SQL01, separa el NAS antiguo que solo sabe RC4 y decide qué lo habría parado.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Kerberoasting: piden un ticket y rompen la contraseña en casa', cat: 'incidentes', pub: '2026-12-17T19:30:00+01:00'},
  {id: 'infostealer', ic: '🧲', title: 'El crack que vació el navegador', desc: 'Una empleada de una empresa ficticia abre el crack de un juego y a la mañana siguiente entran en sus cuentas sin contraseña ni código: cruza el acceso a archivos del EDR (Login Data, Cookies, Local State) con Sysmon 1, 11, 22 y 3, sigue el paquete hasta api.telegram.org, separa el antivirus, la copia de seguridad y el Telegram de verdad, y decide qué harías primero.', level: 'Medio', lvl: 'mid', mins: 15, video: 'Infostealer: lo que roba en segundos y cómo lo ve el SOC', cat: 'incidentes', pub: '2026-12-18T19:30:00+01:00'},
  {id: 'reto-dns', ic: '🕳️', title: 'Reto SOC: el túnel en el DNS', desc: 'Seis nombres en el registro DNS del portátil de una empresa ficticia y uno es un túnel que saca datos: mira lo largo que es el nombre, el dominio, el ritmo y el tipo TXT como un analista SOC, descubre cuál es, por qué los nombres feos o muy repetidos no lo son y qué programa lo hace.', level: 'Fácil', lvl: 'easy', mins: 12, video: 'Una de estas seis consultas DNS es un túnel que saca datos. Tienes diez segundos', cat: 'redes', pub: '2026-12-19T19:30:00+01:00'},
  {id: 'psexec', ic: '🔀', title: 'El salto de PsExec', desc: 'Un intruso saltó de PC en PC en una empresa ficticia con PsExec y la misma contraseña de administrador local en todos los equipos: cruza los 7045 (servicio PSEXESVC), los 5145 en ADMIN$, los 4624 tipo 3 y el árbol de procesos, separa el PsExec legítimo del equipo de sistemas y decide qué lo habría parado.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Movimiento lateral con PsExec: así salta de PC en PC, y así lo ve el SOC', cat: 'incidentes', pub: '2026-12-20T19:30:00+01:00'},
  {id: 'consentimiento-oauth', ic: '🔑', title: 'La app que pidió permiso', desc: 'Dos empleados de una empresa ficticia pulsaron «Aceptar» en la pantalla de permisos real de Microsoft y una app «Visor de PDF» empezó a leer su correo (phishing de consentimiento): cruza la auditoría de Entra ID, las aplicaciones empresariales y los MailItemsAccessed, separa la app legítima y decide qué lo habría parado.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Phishing de consentimiento: la app que pide permiso a tu Microsoft 365', cat: 'phishing', pub: '2026-12-21T19:30:00+01:00'},
  {id: 'lsass', ic: '🗝️', title: 'Caza el volcado de LSASS', desc: 'Alguien copió la memoria de LSASS en el portátil de Ana, en una empresa ficticia, y con lo que sacó entró en dos servidores: cruza los Sysmon 10 (ProcessAccess) sobre lsass.exe, el Sysmon 11 del .dmp y los 4624, separa el ruido legítimo y descubre de quién eran las credenciales y por qué estaban ahí.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Volcado de LSASS: así roban las contraseñas de la memoria', cat: 'incidentes', pub: '2026-12-22T19:30:00+01:00'},
  {id: 'webshell', ic: '🐚', title: 'Caza la webshell', desc: 'El servidor web de una tienda ficticia (IIS) abrió una consola de madrugada: cruza Sysmon 1 (w3wp.exe → cmd.exe), Sysmon 11 (un .aspx nuevo en uploads) y el log de IIS, separa la compilación normal de ASP.NET y descubre por dónde entró, desde dónde la usaban y qué buscaba.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Webshell: el servidor web que abre una consola, y así lo ve el SOC', cat: 'web', pub: '2026-12-23T19:30:00+01:00'},
  {id: 'password-spraying', ic: '🎄', title: 'Caza el password spraying', desc: 'El 24 de diciembre alguien probó una contraseña típica contra todas las cuentas de una empresa ficticia, una vez cada una y despacio, sin que saltara el bloqueo: cruza los 4771 y 4625, los 4624 y los inicios de sesión de Entra ID (50126), separa los fallos normales y descubre desde dónde, cuántas cuentas probó y cuál cayó.', level: 'Fácil', lvl: 'easy', mins: 10, video: 'Password spraying: una contraseña contra mil cuentas', cat: 'incidentes', pub: '2026-12-24T19:30:00+01:00'},
  {id: 'reto-powershell', ic: '🎁', title: 'Reto SOC: la orden codificada de Nochebuena', desc: 'Seis órdenes de PowerShell en los Sysmon 1 de una empresa ficticia la noche de Navidad y una viene codificada: mira quién la lanza y sus parámetros como un analista SOC, separa el inventario con Bypass que es legítimo, sigue el adjunto de Word y decide qué la habría parado (4104, AMSI y reglas ASR).', level: 'Fácil', lvl: 'easy', mins: 12, video: 'Una de estas seis órdenes de PowerShell viene codificada. Tienes diez segundos', cat: 'incidentes', pub: '2026-12-25T19:30:00+01:00'},
  {id: 'rclone', ic: '☁️', title: 'Caza la nube del atacante', desc: 'A las 04:12 el servidor de archivos de una empresa ficticia sacó 212 GB a internet: cruza Sysmon 1 (OriginalFileName y Description), el rclone.conf nuevo de Sysmon 11, las consultas a MEGA de Sysmon 22 y el cortafuegos, descubre el rclone renombrado, separa la copia nocturna legítima y decide qué harías primero.', level: 'Medio', lvl: 'mid', mins: 12, video: 'Exfiltración con rclone: tus archivos a la nube del atacante', cat: 'incidentes', pub: '2026-12-26T19:30:00+01:00'},
  {id: 'mshta', ic: '🚪', title: 'Caza el mshta del captcha falso', desc: 'Una empleada de una empresa ficticia resolvió un «captcha» pegando algo en Ejecutar y a las dos horas intentaron entrar en el banco con su usuario: cruza Sysmon 1, Sysmon 3 y la clave RunMRU, encuentra el mshta.exe que abrió la puerta y lo que lanzó después, separa el instalador de la impresora que también usa mshta y decide qué harías primero.', level: 'Fácil', lvl: 'easy', mins: 12, video: 'mshta: el programa de Windows que abre la puerta (LOLBin)', cat: 'incidentes', pub: '2026-12-27T19:30:00+01:00'},
  {id: 'byovd', ic: '🛡️', title: 'Caza el driver que apagó el EDR', desc: 'El EDR de un portátil de una empresa ficticia se calló a las 03:12 y al rato el servidor de archivos empezó a cifrarse: cruza Sysmon 6, el evento 7045 y los latidos de la consola, encuentra el driver vulnerable firmado (BYOVD) que lo apagó, separa el driver legítimo de la ventana de parches y decide qué harías primero.', level: 'Medio', lvl: 'mid', mins: 15, video: 'BYOVD: traen su propio driver vulnerable para apagar tu antivirus', cat: 'incidentes', pub: '2026-12-28T19:30:00+01:00'},
  {id: 'paquete-falso', ic: '📦', title: 'Caza el paquete falso de npm', desc: 'Una desarrolladora de una empresa ficticia hizo npm install siguiendo un tutorial y a la mañana siguiente alguien usaba su token de GitHub: cruza la salida de npm con Sysmon 1, 22, 3 y 11, encuentra el paquete con nombre casi igual (typosquatting) y su postinstall, separa el postinstall legítimo de esbuild y decide qué harías primero.', level: 'Fácil', lvl: 'easy', mins: 12, video: 'El paquete falso de npm: un nombre casi igual que te roba las claves', cat: 'incidentes', pub: '2026-12-29T19:30:00+01:00'},
  {id: 'html-smuggling', ic: '🧩', title: 'Caza el zip que nadie descargó', desc: 'Una empleada de una empresa ficticia abrió una factura .html del correo y a los dos minutos tenía un factura.zip en Descargas que el proxy nunca vio: cruza la pasarela de correo, Sysmon 11, Sysmon 15 (HostUrl) y Sysmon 1, descubre el HTML smuggling que montó el zip dentro del navegador, separa el boletín interno legítimo y decide qué harías primero.', level: 'Medio', lvl: 'mid', mins: 15, video: 'HTML smuggling: el adjunto .html que monta el virus dentro de tu navegador', cat: 'phishing', pub: '2026-12-30T19:30:00+01:00'},
  {id: 'reto-servicios', ic: '🥂', title: 'Reto SOC: el servicio del atacante en Nochevieja', desc: 'Seis servicios nuevos (evento 7045) en una empresa ficticia el 31 de diciembre y uno lo ha instalado un atacante: mira la ruta, cómo arranca y quién lo instaló como un analista SOC, separa el driver de Sysmon que asusta pero es legítimo, cruza el 4697 y la VPN y decide qué harías primero.', level: 'Fácil', lvl: 'easy', mins: 12, video: 'Uno de estos seis servicios nuevos lo ha instalado un atacante. Tienes diez segundos', cat: 'incidentes', pub: '2026-12-31T19:30:00+01:00'},
];

// A lab with `pub` (ISO date) stays hidden until its video goes live; the page unlocks itself at that moment.
const isLive = l => !l.pub || Date.now() >= Date.parse(l.pub);
const LIVE = () => LABS.filter(isLive);
function wakeAt(pub, fn) { const ms = Date.parse(pub) - Date.now(); if (ms > 0 && ms < 864e5) setTimeout(fn, ms + 1000); }
// Opening an unpublished lab by its URL behaves as if it did not exist yet: back to the catalog.
(() => {
  const lab = LABS.find(l => location.pathname.includes('/' + l.id + '/'));
  if (lab && !isLive(lab)) { document.documentElement.style.display = 'none'; location.replace('../index.html'); }
})();

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem('n4labs:' + k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('n4labs:' + k, JSON.stringify(v)); } catch (e) {} },
};
// Anonymous, cookie-free events (GoatCounter). The script loads async, so retry briefly.
function track(path, title) {
  let n = 0;
  const send = () => {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({path, title: title || path, event: true});
    else if (n++ < 20) setTimeout(send, 500);
  };
  send();
}
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[“”"'`]/g, '').replace(/\s+/g, ' ').trim();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Catalog: «Novedad» for the lab released today (Madrid time), then filters (search, category, level, status) kept in the URL hash.
const CATS = [
  {id: 'phishing', ic: '🎣', name: 'Phishing y contraseñas'},
  {id: 'movil', ic: '📱', name: 'Móvil y privacidad'},
  {id: 'redes', ic: '🛜', name: 'Redes y dispositivos'},
  {id: 'incidentes', ic: '🔎', name: 'Investigación de incidentes'},
  {id: 'ia', ic: '🤖', name: 'Inteligencia artificial'},
  {id: 'web', ic: '🌐', name: 'Webs y aplicaciones'},
];
const LEVELS = [['easy', 'Fácil'], ['mid', 'Medio'], ['hard', 'Difícil']];
const madridDay = ms => new Date(ms).toLocaleDateString('es-ES', {timeZone: 'Europe/Madrid'});
const isNew = l => l.pub && isLive(l) && madridDay(Date.parse(l.pub)) === madridDay(Date.now());
const catOf = l => CATS.find(c => c.id === l.cat) || {ic: '🧪', name: 'Otros'};

function readFilters() {
  const p = new URLSearchParams(location.hash.slice(1));
  return {q: p.get('q') || '', cat: p.get('cat') || '', lvl: p.get('nivel') || '', st: p.get('estado') || ''};
}
function writeFilters(f) {
  const p = new URLSearchParams();
  if (f.q) p.set('q', f.q); if (f.cat) p.set('cat', f.cat); if (f.lvl) p.set('nivel', f.lvl); if (f.st) p.set('estado', f.st);
  const h = p.toString();
  history.replaceState(null, '', h ? '#' + h : location.pathname + location.search);
}

function renderCatalog(el) {
  LABS.filter(l => !isLive(l)).forEach(l => wakeAt(l.pub, () => renderCatalog(el)));
  const labs = LIVE().sort((a, b) => isNew(b) - isNew(a) || Date.parse(b.pub || 0) - Date.parse(a.pub || 0));
  const done = l => !!store.get('done:' + l.id);
  const solved = labs.filter(done).length;
  document.getElementById('pcount').textContent = `${solved} de ${labs.length} resueltos`;
  document.getElementById('pbar').style.width = `${100 * solved / labs.length}%`;

  const box = document.getElementById('filters'), empty = document.getElementById('empty');
  let f = readFilters();
  const chip = (group, val, label, n, on) => `<button type="button" class="chip${on ? ' on' : ''}" data-g="${group}" data-v="${val}" aria-pressed="${on}">${label}${n === null ? '' : ` <span>${n}</span>`}</button>`;

  function draw() {
    const q = norm(f.q);
    const match = (l, skip) =>
      (skip === 'cat' || !f.cat || l.cat === f.cat) &&
      (skip === 'lvl' || !f.lvl || l.lvl === f.lvl) &&
      (!f.st || (f.st === 'hechos') === done(l)) &&
      (!q || norm([l.title, l.desc, l.video, catOf(l).name].join(' ')).includes(q));
    const levels = LEVELS.filter(([v]) => labs.some(l => l.lvl === v));
    box.querySelector('.cats').innerHTML = chip('cat', '', 'Todos', labs.filter(l => match(l, 'cat')).length, !f.cat) +
      CATS.filter(c => labs.some(l => l.cat === c.id)).map(c => chip('cat', c.id, c.name, labs.filter(l => l.cat === c.id && match(l, 'cat')).length, f.cat === c.id)).join('');
    box.querySelector('.more').innerHTML =
      chip('lvl', '', 'Cualquier nivel', null, !f.lvl) + levels.map(([v, n]) => chip('lvl', v, n, null, f.lvl === v)).join('') +
      '<span class="sep" aria-hidden="true"></span>' +
      chip('st', '', 'Cualquier estado', null, !f.st) + chip('st', 'pendientes', 'Pendientes', null, f.st === 'pendientes') + chip('st', 'hechos', 'Completados', null, f.st === 'hechos');
    const shown = labs.filter(l => match(l));
    const filtered = !!(f.q || f.cat || f.lvl || f.st);
    el.innerHTML = shown.map(l => {
      const c = catOf(l), nw = isNew(l);
      return `
    <a class="lab${nw ? ' nuevo' : ''}" href="${l.id}/index.html">
      <div>
        ${nw ? '<span class="nov">Nuevo hoy</span>' : ''}
        <h3>${esc(l.title)}${done(l) ? '<span class="hecho">Resuelto</span>' : ''}</h3>
        <p>${esc(l.desc)}</p>
      </div>
      <div class="meta"><b>${esc(c.name)}</b><span><span class="${l.lvl}">${l.level}</span> · ${l.mins} min</span><span>Vídeo: ${esc(l.video)}</span></div>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
    </a>`;
    }).join('');
    box.querySelector('.res').textContent = filtered ? `${shown.length} de ${labs.length} labs` : `${labs.length} labs`;
    box.querySelector('.clear').hidden = !filtered;
    empty.hidden = shown.length > 0;
    writeFilters(f);
  }

  if (!box.dataset.ready) {
    box.dataset.ready = 1;
    box.innerHTML = `
      <div class="frow"><input type="search" class="search" placeholder="Buscar: WhatsApp, Wi-Fi, contraseña…" aria-label="Buscar labs"><span class="res" aria-live="polite"></span><button type="button" class="clear" hidden>Quitar filtros</button></div>
      <div class="cats chips" role="group" aria-label="Categoría"></div>
      <div class="more chips" role="group" aria-label="Nivel y estado"></div>`;
    const s = box.querySelector('.search');
    s.addEventListener('input', () => { f.q = s.value; draw(); });
    box.addEventListener('click', e => {
      const b = e.target.closest('.chip');
      if (b) { f[b.dataset.g] = b.dataset.v; draw(); track('labs/filtro/' + b.dataset.g + '/' + (b.dataset.v || 'todos')); }
      if (e.target.closest('.clear')) { f = {q: '', cat: '', lvl: '', st: ''}; s.value = ''; draw(); }
    });
    empty.querySelector('button').addEventListener('click', () => box.querySelector('.clear').click());
    window.addEventListener('hashchange', () => { f = readFilters(); s.value = f.q; draw(); });
    s.value = f.q;
  }
  draw();
}

// tasks: [{q, type: 'text'|'choice', options?, accept: fn(normalizedAnswer) -> bool | array of answers, hint, explain}]
function runLab(id, tasks, flag) {
  const box = document.getElementById('tasks');
  const state = store.get('state:' + id) || {};
  track(`lab/${id}/abierto`, `Lab abierto: ${id}`);
  box.innerHTML = `
    <div class="tasks-hd"><h2>Preguntas</h2><div class="pasos" aria-hidden="true">${tasks.map(() => '<i></i>').join('')}</div><span class="cuenta" aria-live="polite"></span></div>
    <ol class="task-list">${tasks.map((t, i) => `
    <li class="task" id="t${i}">
      <span class="n" aria-hidden="true"><span>${i + 1}</span></span>
      <div class="q"><span class="vh">Pregunta ${i + 1}. </span>${t.q}</div>
      <form class="ans" data-i="${i}">
        ${t.type === 'choice'
          ? t.options.map((o, j) => `<label><input type="radio" name="c${i}" value="${j}"> <span>${o}</span></label>`).join('') + '<button class="btn">Comprobar</button>'
          : `<input name="a" autocomplete="off" spellcheck="false" placeholder="${esc(t.ph || 'Tu respuesta')}" aria-label="Respuesta ${i + 1}"><button class="btn">Comprobar</button>`}
      </form>
      <div class="fb" role="status"></div>
      ${t.hint ? `<details class="hint"><summary>Pista</summary>${t.hint}</details>` : ''}
      <div class="explain">${t.explain || ''}</div>
    </li>`).join('')}
    </ol>`;

  const items = [...box.querySelectorAll('.task')], marks = [...box.querySelectorAll('.pasos i')];
  const mark = (i, ok) => { items[i].classList.toggle('ok', ok); };
  // Progreso arriba (pegajoso) y la primera pregunta sin resolver resaltada: así se sigue el hilo.
  const progress = () => {
    const n = tasks.filter((_, i) => state[i]).length, cur = tasks.findIndex((_, i) => !state[i]);
    items.forEach((el, i) => el.classList.toggle('ahora', i === cur));
    marks.forEach((m, i) => { m.className = state[i] ? 'ok' : i === cur ? 'ahora' : ''; });
    box.querySelector('.cuenta').innerHTML = `<b>${n}</b> de ${tasks.length} resueltas`;
  };
  const next = () => {
    const cur = tasks.findIndex((_, i) => !state[i]);
    const to = cur < 0 ? document.getElementById('win') : items[cur];
    to.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
    const field = cur < 0 ? null : to.querySelector('input');
    if (field) setTimeout(() => field.focus({preventScroll: true}), 400);
  };
  const win = document.getElementById('win');
  prepareWin(win, flag);
  const check = () => {
    const all = tasks.every((_, i) => state[i]);
    progress();
    win.classList.toggle('on', all);
    if (all) {
      if (!store.get('done:' + id)) track(`lab/${id}/bandera`, `Bandera conseguida: ${id}`);
      store.set('done:' + id, true); document.getElementById('flag').textContent = flag;
    }
  };
  tasks.forEach((t, i) => { if (state[i]) { mark(i, true); fillSolved(i); } });

  function fillSolved(i) {
    const f = box.querySelector(`form[data-i="${i}"]`);
    if (tasks[i].type === 'choice') { const r = f.querySelector(`input[value="${tasks[i].correct}"]`); if (r) r.checked = true; }
    else f.a.value = state['v' + i] || '';
    f.nextElementSibling.textContent = '✓ Correcto'; f.nextElementSibling.className = 'fb good';
  }

  box.addEventListener('click', e => { if (e.target.closest('.sig')) next(); });
  box.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, i = +f.dataset.i, t = tasks[i], fb = f.nextElementSibling;
    let ok = false, raw = '';
    if (t.type === 'choice') {
      const sel = f.querySelector('input:checked');
      if (!sel) { fb.textContent = 'Elige una opción.'; fb.className = 'fb bad'; return; }
      ok = +sel.value === t.correct;
    } else {
      raw = f.a.value; const a = norm(raw);
      if (!a) { fb.textContent = 'Escribe una respuesta.'; fb.className = 'fb bad'; return; }
      ok = typeof t.accept === 'function' ? t.accept(a) : t.accept.map(norm).includes(a);
    }
    if (ok && !state[i]) track(`lab/${id}/pregunta-${i + 1}`, `Pregunta ${i + 1} acertada: ${id}`);
    if (!ok) track(`lab/${id}/fallo-${i + 1}`, `Fallo en la pregunta ${i + 1}: ${id}`);
    if (ok) {
      state[i] = true; state['v' + i] = raw; store.set('state:' + id, state); mark(i, true);
      const done = tasks.every((_, k) => state[k]);
      fb.className = 'fb good';
      fb.innerHTML = `✓ Correcto<button type="button" class="sig">${done ? 'Ver tu bandera ↓' : 'Siguiente pregunta ↓'}</button>`;
    }
    else { fb.textContent = t.wrong || '✗ No es eso. Revisa la evidencia (o abre la pista).'; fb.className = 'fb bad'; mark(i, false); }
    check();
  });
  document.getElementById('reset')?.addEventListener('click', () => {
    track(`lab/${id}/reinicio`, `Reto reiniciado: ${id}`);
    store.set('state:' + id, {}); store.set('done:' + id, false); location.reload();
  });
  check();
}

// Bandera: cada lab trae «Bandera: <code id=flag>» y un párrafo tipo «Lo que haría X: a; b; c».
// Aquí se le da forma: caja con la bandera y botón de copiar, y la lección como título y lista.
function prepareWin(win, flag) {
  if (!win || win.dataset.ready) return;
  win.dataset.ready = 1;
  const code = win.querySelector('#flag'), pFlag = code && code.closest('p');
  if (pFlag) {
    const caja = document.createElement('div');
    caja.className = 'bandera';
    caja.innerHTML = '<span class="et">Tu bandera</span>';
    caja.append(code);
    const copy = document.createElement('button');
    copy.type = 'button'; copy.className = 'btn ghost'; copy.textContent = 'Copiar';
    copy.addEventListener('click', () => {
      (navigator.clipboard ? navigator.clipboard.writeText(flag) : Promise.reject()).then(() => {
        copy.textContent = 'Copiada'; setTimeout(() => { copy.textContent = 'Copiar'; }, 1800);
      }).catch(() => { const r = document.createRange(); r.selectNodeContents(code); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); });
    });
    caja.append(copy);
    pFlag.replaceWith(caja);
    const h = win.querySelector('h2');
    if (h) {
      h.textContent = 'Reto resuelto';
      const sub = document.createElement('p'); sub.className = 'sub-win';
      sub.textContent = 'Has acertado todas las preguntas. Esta es la bandera del reto:';
      h.after(sub);
    }
  }
  // Divide un HTML por un separador sin cortar dentro de etiquetas (<code>, <b>…).
  const split = (html, re) => {
    const out = []; let depth = 0, cur = '', i = 0;
    while (i < html.length) {
      if (html[i] === '<') {
        const j = html.indexOf('>', i), tag = html.slice(i, j + 1);
        depth += tag[1] === '/' ? -1 : /\/>$/.test(tag) ? 0 : 1; cur += tag; i = j + 1; continue;
      }
      const m = depth === 0 ? html.slice(i).match(re) : null;
      if (m) { out.push(cur); cur = ''; i += m[0].length; continue; }
      cur += html[i++];
    }
    out.push(cur);
    return out.map(x => x.trim()).filter(Boolean);
  };
  const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
  win.querySelectorAll(':scope > p:not(.sub-win)').forEach(p => {
    const html = p.innerHTML.trim();
    const m = html.match(/^([^<:]{3,48}):\s+/);
    const body = m ? html.slice(m[0].length) : html;
    let parts = split(body, /^;\s+/);
    if (parts.length < 3) parts = split(body, /^\.\s+(?=[A-ZÁÉÍÓÚÑ¿])/).map((x, k, a) => (k < a.length - 1 ? x + '.' : x));
    if (!m && parts.length < 3) return;
    const sec = document.createElement('div');
    sec.className = 'leccion';
    sec.innerHTML = (m ? `<h3>${cap(m[1])}</h3>` : '') +
      (parts.length > 1 ? '<ul>' + parts.map(x => `<li>${cap(x.replace(/^y\s+/, ''))}</li>`).join('') + '</ul>' : `<p>${body}</p>`);
    p.replaceWith(sec);
  });
}

// simple table filter: rows = array of arrays; cls(row) -> row class
function makeTable({el, cols, rows, cls, filters}) {
  const tbody = el.querySelector('tbody'), count = el.querySelector('.count');
  el.querySelector('thead').innerHTML = '<tr>' + cols.map(c => `<th>${c}</th>`).join('') + '</tr>';
  const draw = () => {
    const vals = filters.map(f => f.el.value);
    const shown = rows.filter(r => filters.every((f, k) => f.test(r, vals[k])));
    tbody.innerHTML = shown.map(r => `<tr class="${cls ? cls(r) : ''}">${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
    count.textContent = `${shown.length} de ${rows.length} filas`;
  };
  filters.forEach(f => f.el.addEventListener('input', draw));
  draw();
}
