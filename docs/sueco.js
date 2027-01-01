// Lecciones de sueco: una por día. Cada palabra: [sueco, pronunciación aproximada, español].
// Para añadir más, copia un bloque { ... } al final de la lista.
window.LECCIONES = [
{ tema: "En obra", palabras: [
  ["betong","be-TONG","hormigón"],["armering","ar-MEH-ring","armadura"],["balk","balk","viga"],["pelare","PEH-la-re","pilar"],
  ["ritning","RIIT-ning","plano (dibujo)"],["bygglov","BÜG-lov","licencia de obra"],["skyddshjälm","SHÜDS-yelm","casco de seguridad"],
  ["glutenfri","glu-TEN-fri","sin gluten"],["kvitto","KVI-to","tique, recibo"],["Hur mycket kostar det?","hur MÜ-ke KOS-tar de","¿Cuánto cuesta?"]],
  frase: ["Kan du skicka ritningen till mig?","¿Puedes enviarme el plano?","«Ritningen» = «el plano»: en sueco el artículo va pegado al final."] },
{ tema: "Saludos y cortesía", palabras: [
  ["hej","jei","hola"],["hej då","jei DO","adiós"],["tack","tak","gracias"],["tack så mycket","tak so MÜ-ke","muchas gracias"],
  ["varsågod","VAR-so-gud","de nada / aquí tienes"],["ursäkta","UR-shek-ta","perdona, disculpe"],["förlåt","för-LOT","lo siento"],
  ["god morgon","gu MOR-gon","buenos días"],["ja","ia","sí"],["nej","nei","no"]],
  frase: ["Trevligt att träffas!","¡Encantado de conocerte!","Se dice al presentarte a alguien por primera vez."] },
{ tema: "En la oficina", palabras: [
  ["möte","MÖ-te","reunión"],["kollega","ko-LEH-ga","compañero de trabajo"],["chef","shef","jefe"],["lunch","lunsh","comida (de mediodía)"],
  ["fika","FII-ka","pausa para el café"],["dator","DAA-tor","ordenador"],["skrivbord","SKRIIV-burd","escritorio"],["projekt","pro-SHEKT","proyecto"],
  ["semester","se-MES-ter","vacaciones"],["lön","lön","sueldo"]],
  frase: ["Ska vi ta en fika?","¿Hacemos una pausa para el café?","La fika es casi sagrada en Suecia: café y algo dulce con los compañeros."] },
{ tema: "Estructuras", palabras: [
  ["stål","stol","acero"],["last","last","carga"],["fundament","fun-da-MENT","cimentación"],["platta","PLA-ta","losa"],
  ["vägg","veg","muro, pared"],["bjälklag","BIELK-laag","forjado"],["påle","PO-le","pilote"],["svets","svets","soldadura"],
  ["bult","bult","perno"],["hållfasthet","HOL-fast-het","resistencia"]],
  frase: ["Lasten är för stor för balken.","La carga es demasiado grande para la viga.","«För» delante de un adjetivo significa «demasiado»."] },
{ tema: "Supermercado", palabras: [
  ["mjölk","miölk","leche"],["bröd","bröd","pan"],["ost","ust","queso"],["ägg","eg","huevo"],["smör","smör","mantequilla"],
  ["kött","shöt","carne"],["fisk","fisk","pescado"],["frukt","frukt","fruta"],["grönsaker","GRÖN-saa-ker","verduras"],["påse","PO-se","bolsa"]],
  frase: ["Vill du ha en påse?","¿Quieres una bolsa?","Te lo preguntarán en la caja del ICA; las bolsas se pagan."] },
{ tema: "Vivienda", palabras: [
  ["lägenhet","LEH-gen-het","piso, apartamento"],["hyra","HÜ-ra","alquiler"],["nyckel","NÜ-kel","llave"],["kök","shök","cocina"],
  ["badrum","BAAD-rum","baño"],["sovrum","SOOV-rum","dormitorio"],["tvättstuga","TVET-stuu-ga","lavandería comunitaria"],
  ["hyresvärd","HÜ-res-verd","casero"],["el","el","electricidad"],["grannar","GRA-nar","vecinos"]],
  frase: ["När kan jag flytta in?","¿Cuándo puedo mudarme?","En muchos edificios la lavadora está en la «tvättstuga» y se reserva turno."] },
{ tema: "Transporte", palabras: [
  ["buss","bus","autobús"],["tåg","tog","tren"],["station","sta-SHUUN","estación"],["biljett","bil-YET","billete"],
  ["hållplats","HOL-plats","parada"],["cykel","SÜ-kel","bicicleta"],["bil","biil","coche"],["försenad","för-SEH-nad","retrasado"],
  ["avgång","AAV-gong","salida"],["ankomst","AN-komst","llegada"]],
  frase: ["Går det här tåget till Stockholm?","¿Este tren va a Estocolmo?","Verás «Försenad» en los paneles cuando un tren vaya con retraso."] },
{ tema: "Números del 1 al 10", palabras: [
  ["en / ett","en / et","uno"],["två","tvo","dos"],["tre","tre","tres"],["fyra","FÜ-ra","cuatro"],["fem","fem","cinco"],
  ["sex","seks","seis"],["sju","shuu","siete"],["åtta","O-ta","ocho"],["nio","NII-u","nueve"],["tio","TII-u","diez"]],
  frase: ["Klockan är sju.","Son las siete.","«Klockan» = «el reloj»: para decir la hora se usa siempre así."] },
{ tema: "El tiempo", palabras: [
  ["väder","VEH-der","tiempo (meteorología)"],["snö","snö","nieve"],["regn","regn","lluvia"],["kallt","kalt","frío"],
  ["varmt","varmt","calor, caliente"],["sol","suul","sol"],["vind","vind","viento"],["mörkt","mörkt","oscuro"],
  ["minusgrader","MII-nus-graa-der","grados bajo cero"],["halt","halt","resbaladizo"]],
  frase: ["Det är halt ute idag.","Hoy resbala en la calle.","En invierno oirás mucho «halt»: hielo en la acera."] },
{ tema: "Días de la semana", palabras: [
  ["måndag","MON-da","lunes"],["tisdag","TIIS-da","martes"],["onsdag","UUNS-da","miércoles"],["torsdag","TUURS-da","jueves"],
  ["fredag","FREH-da","viernes"],["lördag","LÖR-da","sábado"],["söndag","SÖN-da","domingo"],["idag","i-DAAG","hoy"],
  ["imorgon","i-MOR-on","mañana"],["igår","i-GOR","ayer"]],
  frase: ["Vi ses på måndag!","¡Nos vemos el lunes!","Los días se escriben en minúscula, como en español."] },
{ tema: "Seguridad en obra", palabras: [
  ["varning","VAAR-ning","aviso, peligro"],["skyddsskor","SHÜDS-skuur","calzado de seguridad"],["varselväst","VAR-sel-vest","chaleco reflectante"],
  ["ställning","STEL-ning","andamio"],["kran","kraan","grúa"],["olycka","UU-lü-ka","accidente"],["skyddsglasögon","SHÜDS-glaas-ö-gon","gafas de protección"],
  ["hörselskydd","HÖR-sel-shüd","protección auditiva"],["nödutgång","NÖD-uut-gong","salida de emergencia"],["första hjälpen","FÖRS-ta IEL-pen","primeros auxilios"]],
  frase: ["Du måste bära hjälm här.","Aquí tienes que llevar casco.","«Måste» = «tener que», igual para todas las personas."] },
{ tema: "Papeleo", palabras: [
  ["personnummer","pe-SHUUN-nu-mer","número personal"],["Skatteverket","SKA-te-ver-ket","Agencia Tributaria sueca"],["folkbokföring","FOLK-buk-fö-ring","empadronamiento"],
  ["bankkonto","BANK-kon-tu","cuenta bancaria"],["BankID","BANK-ai-di","identificación electrónica"],["blankett","blan-KET","formulario"],
  ["ansökan","AN-sö-kan","solicitud"],["kontrakt","kon-TRAKT","contrato"],["skatt","skat","impuesto"],["underskrift","UN-der-skrift","firma"]],
  frase: ["Jag behöver ett personnummer.","Necesito un número personal.","Sin personnummer cuesta abrir una cuenta o tener BankID: es lo primero."] },
{ tema: "Restaurante", palabras: [
  ["meny","me-NÜ","carta"],["nota","NUU-ta","cuenta"],["vatten","VA-ten","agua"],["kaffe","KA-fe","café"],["öl","öl","cerveza"],
  ["vin","viin","vino"],["förrätt","FÖR-ret","entrante"],["huvudrätt","HUU-vud-ret","plato principal"],["efterrätt","EF-ter-ret","postre"],
  ["dagens lunch","DAA-gens lunsh","menú del día"]],
  frase: ["Kan jag få notan, tack?","¿Me trae la cuenta, por favor?","«Dagens lunch» suele incluir ensalada, pan y café: la opción barata a mediodía."] },
{ tema: "Salud", palabras: [
  ["läkare","LEH-ka-re","médico"],["apotek","a-pu-TEEK","farmacia"],["vårdcentral","VORD-sen-traal","centro de salud"],["ont","unt","dolor"],
  ["feber","FEH-ber","fiebre"],["förkyld","för-SHÜLD","resfriado"],["recept","re-SEPT","receta"],["sjuk","shuuk","enfermo"],
  ["tandläkare","TAND-leh-ka-re","dentista"],["akuten","a-KUU-ten","urgencias"]],
  frase: ["Jag har ont i huvudet.","Me duele la cabeza.","«Ha ont i…» = «dolerle a uno…»: ont i magen, ont i ryggen."] },
{ tema: "Verbos básicos", palabras: [
  ["vara","VAA-ra","ser, estar"],["ha","ha","tener"],["göra","YÖ-ra","hacer"],["gå","go","ir (andando)"],["komma","KO-ma","venir"],
  ["säga","SEI-a","decir"],["se","se","ver"],["vilja","VIL-ia","querer"],["kunna","KU-na","poder, saber"],["behöva","be-HÖ-va","necesitar"]],
  frase: ["Jag vill lära mig svenska.","Quiero aprender sueco.","Los verbos no cambian con la persona: jag vill, du vill, vi vill."] },
{ tema: "Preguntas", palabras: [
  ["vad","vaa","qué"],["vem","vem","quién"],["var","var","dónde"],["när","ner","cuándo"],["varför","VAR-för","por qué"],
  ["hur","huur","cómo"],["vilken","VIL-ken","cuál"],["hur många","huur MON-a","cuántos"],["hur mycket","huur MÜ-ke","cuánto"],["vart","vart","adónde"]],
  frase: ["Var ligger närmaste mataffär?","¿Dónde está el supermercado más cercano?","«Var» es dónde estás; «vart» es adónde vas."] },
{ tema: "Centros de datos", palabras: [
  ["datacenter","DAA-ta-sen-ter","centro de datos"],["server","SÖR-ver","servidor"],["kylning","SHÜL-ning","refrigeración"],["ström","ström","corriente, electricidad"],
  ["reservkraft","re-SERV-kraft","energía de respaldo"],["kabel","KAA-bel","cable"],["upphöjt golv","UP-höit golv","suelo técnico"],
  ["brandskydd","BRAND-shüd","protección contra incendios"],["ventilation","ven-ti-la-SHUUN","ventilación"],["transformator","trans-for-MAA-tor","transformador"]],
  frase: ["Kylningen behöver mer ström.","La refrigeración necesita más potencia.","Suecia atrae centros de datos por su clima frío y su energía limpia."] },
{ tema: "Adjetivos", palabras: [
  ["stor","stuur","grande"],["liten","LII-ten","pequeño"],["ny","nü","nuevo"],["gammal","GA-mal","viejo"],["bra","braa","bueno, bien"],
  ["dålig","DOO-lig","malo"],["snabb","snab","rápido"],["långsam","LONG-sam","lento"],["dyr","düür","caro"],["billig","BI-lig","barato"]],
  frase: ["Det är för dyrt.","Es demasiado caro.","Con «det» el adjetivo toma -t: dyr → dyrt, stor → stort."] },
{ tema: "Familia y personas", palabras: [
  ["familj","fa-MILI","familia"],["mamma","MA-ma","mamá"],["pappa","PA-pa","papá"],["bror","bruur","hermano"],["syster","SÜS-ter","hermana"],
  ["mormor","MUR-mur","abuela (materna)"],["farmor","FAR-mur","abuela (paterna)"],["flickvän","FLIK-ven","novia"],["vän","ven","amigo"],["barn","baarn","niño, hijo"]],
  frase: ["Min familj bor i Spanien.","Mi familia vive en España.","«Mormor» es la madre de la madre; «farmor», la madre del padre."] },
{ tema: "Tiempo libre", palabras: [
  ["träning","TREH-ning","entrenamiento"],["löpning","LÖP-ning","correr (running)"],["gym","yüm","gimnasio"],["bok","buuk","libro"],["musik","mu-SIIK","música"],
  ["film","film","película"],["promenad","pru-me-NAAD","paseo"],["skidor","SHII-dur","esquís"],["bastu","BAS-tu","sauna"],["helg","heli","fin de semana"]],
  frase: ["Vad gör du i helgen?","¿Qué haces el fin de semana?","Pregunta típica del viernes en la oficina."] },
{ tema: "Materiales", palabras: [
  ["trä","treh","madera"],["glas","glaas","vidrio"],["tegel","TEH-gel","ladrillo"],["sten","steen","piedra"],["sand","sand","arena"],
  ["grus","gruus","grava"],["cement","se-MENT","cemento"],["plåt","plot","chapa"],["isolering","i-su-LEH-ring","aislamiento"],["rör","rör","tubo, tubería"]],
  frase: ["Vi behöver mer grus till grunden.","Necesitamos más grava para la cimentación.","«Grund» y «fundament» se usan los dos para cimentación."] },
{ tema: "Medidas", palabras: [
  ["meter","MEH-ter","metro"],["centimeter","sen-ti-MEH-ter","centímetro"],["millimeter","mi-li-MEH-ter","milímetro"],["ton","ton","tonelada"],["kilo","SHII-lu","kilo"],
  ["längd","lengd","longitud"],["bredd","bred","anchura"],["höjd","höid","altura"],["djup","iuup","profundidad"],["tjocklek","SHOK-leek","espesor"]],
  frase: ["Plattan är tvåhundra millimeter tjock.","La losa tiene 200 mm de espesor.","«Tjock» = grueso; «tunn» = fino."] },
{ tema: "Colores", palabras: [
  ["röd","röd","rojo"],["blå","blo","azul"],["gul","guul","amarillo"],["grön","grön","verde"],["svart","svart","negro"],
  ["vit","viit","blanco"],["grå","gro","gris"],["brun","bruun","marrón"],["orange","o-RANSH","naranja"],["rosa","RUU-sa","rosa"]],
  frase: ["Huset är rött.","La casa es roja.","Las casas rojas con marcos blancos son el clásico sueco (falu rödfärg)."] },
{ tema: "La ciudad", palabras: [
  ["gata","GAA-ta","calle"],["torg","tori","plaza"],["affär","a-FEER","tienda"],["bank","bank","banco"],["sjukhus","SHUUK-huus","hospital"],
  ["kyrka","SHÜR-ka","iglesia"],["park","park","parque"],["bibliotek","bi-bli-u-TEEK","biblioteca"],["centrum","SEN-trum","centro"],["systembolaget","süs-TEEM-buu-laa-get","tienda estatal de alcohol"]],
  frase: ["Hur kommer jag till centrum?","¿Cómo llego al centro?","El alcohol de más de 3,5 % solo se vende en Systembolaget."] },
{ tema: "Cómo te sientes", palabras: [
  ["glad","glaad","contento"],["ledsen","LE-sen","triste"],["trött","tröt","cansado"],["hungrig","HUNG-rig","con hambre"],["stressad","STRE-sad","estresado"],
  ["nervös","ner-VÖS","nervioso"],["lugn","lungn","tranquilo"],["arg","ari","enfadado"],["rädd","red","asustado"],["nöjd","nöid","satisfecho"]],
  frase: ["Jag är trött efter jobbet.","Estoy cansado después del trabajo.","«Glad» no es «alegre» a secas: también «contento» o «feliz»."] },
{ tema: "Reuniones de proyecto", palabras: [
  ["fråga","FRO-ga","pregunta"],["svar","svaar","respuesta"],["förslag","FÖR-slaag","propuesta"],["beslut","be-SLUUT","decisión"],["ändring","EN-dring","cambio, modificación"],
  ["problem","pru-BLEEM","problema"],["lösning","LÖS-ning","solución"],["tidplan","TIID-plaan","cronograma"],["budget","BUD-yet","presupuesto"],["godkänd","GUU-shend","aprobado"]],
  frase: ["Ritningen är godkänd.","El plano está aprobado.","En las reuniones suecas se busca el consenso antes del «beslut»."] },
{ tema: "Cocina sin gluten", palabras: [
  ["mjöl","miöl","harina"],["vete","VEH-te","trigo"],["havre","HAAV-re","avena"],["ris","riis","arroz"],["potatis","pu-TAA-tis","patata"],
  ["pasta","PAS-ta","pasta"],["sallad","SA-lad","ensalada"],["kyckling","SHÜK-ling","pollo"],["lax","laks","salmón"],["innehåller","I-ne-ho-ler","contiene"]],
  frase: ["Innehåller det gluten?","¿Lleva gluten?","En las etiquetas busca «glutenfri» o el aviso «innehåller vete»."] },
{ tema: "Las horas", palabras: [
  ["klocka","KLO-ka","reloj, hora"],["timme","TI-me","hora (60 min)"],["minut","mi-NUUT","minuto"],["halv","halv","media"],["kvart","kvart","cuarto"],
  ["morgon","MOR-on","mañana (parte del día)"],["kväll","kvel","tarde-noche"],["natt","nat","noche"],["tidigt","TII-dit","temprano"],["sent","sent","tarde"]],
  frase: ["Vi börjar klockan sju.","Empezamos a las siete.","Ojo: «halv åtta» son las 7:30, no las 8:30."] },
{ tema: "Herramientas", palabras: [
  ["hammare","HA-ma-re","martillo"],["skruvmejsel","SKRUUV-mei-sel","destornillador"],["borr","bor","taladro, broca"],["såg","sog","sierra"],["tumstock","TUM-stok","metro plegable"],
  ["vattenpass","VA-ten-pas","nivel"],["skruv","skruuv","tornillo"],["spik","spiik","clavo"],["stege","STEH-ge","escalera de mano"],["handskar","HAND-skar","guantes"]],
  frase: ["Kan jag låna vattenpasset?","¿Me prestas el nivel?","«Låna» sirve para pedir y para dejar prestado."] },
{ tema: "Frases de supervivencia", palabras: [
  ["Jag förstår inte","ia för-STOR in-te","no entiendo"],["Kan du upprepa?","kan du UP-re-pa","¿puedes repetir?"],["Vad betyder det?","vaa be-TÜ-der de","¿qué significa eso?"],
  ["Jag pratar lite svenska","ia PRAA-tar LII-te SVENS-ka","hablo un poco de sueco"],["ingen fara","ING-en FAA-ra","no pasa nada"],["lycka till","LÜ-ka til","buena suerte"],
  ["ha det bra","ha de braa","que te vaya bien"],["självklart","SHELV-klart","claro, por supuesto"],["precis","pre-SIIS","exacto"],["kanske","KAN-she","quizás"]],
  frase: ["Kan du prata lite långsammare?","¿Puedes hablar un poco más despacio?","La frase que más vas a usar las primeras semanas."] }
];
