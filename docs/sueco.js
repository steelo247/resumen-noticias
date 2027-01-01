// Lecciones de sueco: una por día, centradas en el día a día.
// Cada palabra: [sueco, pronunciación aproximada, español]. Para añadir más, copia un bloque { ... } al final.
window.LECCIONES = [
{ tema: "Saludos y cortesía", palabras: [
  ["hej","jei","hola"],["hej då","jei DO","adiós"],["tack","tak","gracias"],["tack så mycket","tak so MÜ-ke","muchas gracias"],
  ["varsågod","VAR-so-gud","de nada / aquí tienes"],["ursäkta","UR-shek-ta","perdona, disculpe"],["förlåt","för-LOT","lo siento"],
  ["god morgon","gu MOR-gon","buenos días"],["ja","ia","sí"],["nej","nei","no"]],
  frase: ["Trevligt att träffas!","¡Encantado de conocerte!","Se dice al presentarte a alguien por primera vez."] },
{ tema: "Supermercado básico", palabras: [
  ["mjölk","miölk","leche"],["bröd","bröd","pan"],["ost","ust","queso"],["ägg","eg","huevo"],["smör","smör","mantequilla"],
  ["kött","shöt","carne"],["fisk","fisk","pescado"],["frukt","frukt","fruta"],["grönsaker","GRÖN-saa-ker","verduras"],["påse","PO-se","bolsa"]],
  frase: ["Vill du ha en påse?","¿Quieres una bolsa?","Te lo preguntarán en la caja; las bolsas se pagan."] },
{ tema: "Frutas y verduras", palabras: [
  ["äpple","EP-le","manzana"],["banan","ba-NAAN","plátano"],["apelsin","a-pel-SIIN","naranja"],["päron","PEH-ron","pera"],["jordgubbar","IUURD-gu-bar","fresas"],
  ["tomat","tu-MAAT","tomate"],["gurka","GUR-ka","pepino"],["morot","MUU-rut","zanahoria"],["lök","lök","cebolla"],["paprika","PAP-ri-ka","pimiento"]],
  frase: ["Var hittar jag frukten?","¿Dónde encuentro la fruta?","«Hitta» = encontrar. Te servirá para buscar cualquier cosa en la tienda."] },
{ tema: "Carne, pescado y lácteos", palabras: [
  ["nötkött","NÖT-shöt","ternera"],["fläsk","flesk","cerdo"],["kyckling","SHÜK-ling","pollo"],["köttfärs","SHÖT-färsh","carne picada"],["korv","korv","salchicha"],
  ["lax","laks","salmón"],["räkor","REH-kur","gambas"],["yoghurt","IO-gurt","yogur"],["grädde","GRE-de","nata"],["filmjölk","FIIL-miölk","leche fermentada (tipo kéfir)"]],
  frase: ["Jag tar ett halvt kilo köttfärs.","Me llevo medio kilo de carne picada.","La filmjölk con cereales es el desayuno sueco clásico."] },
{ tema: "Etiquetas y precios", palabras: [
  ["pris","priis","precio"],["jämförpris","IEM-för-priis","precio por kilo o litro"],["extrapris","EKS-tra-priis","oferta"],["bäst före","best FÖ-re","consumir preferentemente antes de"],["ekologisk","e-ku-LOO-gisk","ecológico"],
  ["laktosfri","lak-TOOS-frii","sin lactosa"],["glutenfri","glu-TEN-frii","sin gluten"],["innehåller","I-ne-ho-ler","contiene"],["socker","SO-ker","azúcar"],["fryst","früst","congelado"]],
  frase: ["Innehåller det gluten?","¿Lleva gluten?","En la etiqueta mira «innehåller vete» (contiene trigo) o el sello «glutenfri»."] },
{ tema: "Pagar en la tienda", palabras: [
  ["kort","kort","tarjeta"],["kontant","kon-TANT","en efectivo"],["Swish","svish","pago por móvil"],["kassa","KA-sa","caja"],["självscanning","SHELV-ske-ning","autoescaneo"],
  ["kvitto","KVI-to","tique, recibo"],["betala","be-TAA-la","pagar"],["rabatt","ra-BAT","descuento"],["medlemskort","MED-lems-kort","tarjeta de socio"],["Hur mycket kostar det?","hur MÜ-ke KOS-tar de","¿Cuánto cuesta?"]],
  frase: ["Kan jag betala med kort?","¿Puedo pagar con tarjeta?","Suecia casi no usa efectivo: tarjeta o Swish en todas partes."] },
{ tema: "Carteles y señales", palabras: [
  ["ingång","IN-gong","entrada"],["utgång","UUT-gong","salida"],["öppet","Ö-pet","abierto"],["stängt","stengt","cerrado"],["dra","draa","tirar (puerta)"],
  ["tryck","trük","empujar (puerta)"],["toalett","tu-a-LET","aseo"],["parkering","par-KEH-ring","aparcamiento"],["förbjudet","för-BIUU-det","prohibido"],["privat","pri-VAAT","privado"]],
  frase: ["Öppet alla dagar 8–22","Abierto todos los días de 8 a 22","El horario de las tiendas casi siempre aparece así en la puerta."] },
{ tema: "En la carretera", palabras: [
  ["väg","veeg","carretera"],["motorväg","MUU-tor-veeg","autopista"],["avfart","AAV-fart","salida (de la autopista)"],["påfart","PO-fart","incorporación"],["väjningsplikt","VEI-nings-plikt","ceda el paso"],
  ["vägarbete","VEEG-ar-bee-te","obras en la carretera"],["omväg","OM-veeg","desvío"],["hastighet","HAS-tig-het","velocidad"],["rondell","ron-DEL","rotonda"],["bensinstation","ben-SIIN-sta-shuun","gasolinera"]],
  frase: ["Ta avfart 128 mot Eskilstuna.","Toma la salida 128 hacia Eskilstuna.","«Mot» delante de una ciudad = «en dirección a»."] },
{ tema: "Calles y direcciones", palabras: [
  ["vänster","VENS-ter","izquierda"],["höger","HÖ-ger","derecha"],["rakt fram","rakt FRAM","todo recto"],["hörn","hörn","esquina"],["korsning","KORSH-ning","cruce"],
  ["trafikljus","tra-FIIK-iuus","semáforo"],["övergångsställe","Ö-ver-gongs-ste-le","paso de peatones"],["trottoar","tro-tu-AAR","acera"],["nära","NEH-ra","cerca"],["långt","longt","lejos"]],
  frase: ["Sväng vänster vid trafikljuset.","Gira a la izquierda en el semáforo.","«Sväng» = gira. Lo oirás en Google Maps si lo pones en sueco."] },
{ tema: "Números del 1 al 10", palabras: [
  ["en / ett","en / et","uno"],["två","tvo","dos"],["tre","tre","tres"],["fyra","FÜ-ra","cuatro"],["fem","fem","cinco"],
  ["sex","seks","seis"],["sju","shuu","siete"],["åtta","O-ta","ocho"],["nio","NII-u","nueve"],["tio","TII-u","diez"]],
  frase: ["Klockan är sju.","Son las siete.","«Klockan» = «el reloj»: para decir la hora se usa siempre así."] },
{ tema: "Números y precios", palabras: [
  ["elva","EL-va","once"],["tolv","tolv","doce"],["tjugo","SHUU-gu","veinte"],["trettio","TRE-ti","treinta"],["femtio","FEM-ti","cincuenta"],
  ["hundra","HUN-dra","cien"],["tusen","TUU-sen","mil"],["krona","KRUU-na","corona (una)"],["kronor","KRUU-nur","coronas"],["gratis","GRAA-tis","gratis"]],
  frase: ["Det kostar nittionio kronor.","Cuesta 99 coronas.","Los precios se leen «99:-»: los dos puntos y el guion significan «coronas justas»."] },
{ tema: "Transporte", palabras: [
  ["buss","bus","autobús"],["tåg","tog","tren"],["station","sta-SHUUN","estación"],["biljett","bil-YET","billete"],["hållplats","HOL-plats","parada"],
  ["cykel","SÜ-kel","bicicleta"],["bil","biil","coche"],["försenad","för-SEH-nad","retrasado"],["avgång","AAV-gong","salida"],["ankomst","AN-komst","llegada"]],
  frase: ["Går det här tåget till Stockholm?","¿Este tren va a Estocolmo?","Verás «Försenad» en los paneles cuando un tren vaya con retraso."] },
{ tema: "Vivienda", palabras: [
  ["lägenhet","LEH-gen-het","piso, apartamento"],["hyra","HÜ-ra","alquiler"],["nyckel","NÜ-kel","llave"],["kök","shök","cocina"],["badrum","BAAD-rum","baño"],
  ["sovrum","SOOV-rum","dormitorio"],["tvättstuga","TVET-stuu-ga","lavandería comunitaria"],["hyresvärd","HÜ-res-verd","casero"],["el","el","electricidad"],["grannar","GRA-nar","vecinos"]],
  frase: ["När kan jag flytta in?","¿Cuándo puedo mudarme?","En muchos edificios la lavadora está en la «tvättstuga» y se reserva turno."] },
{ tema: "Reciclaje", palabras: [
  ["återvinning","O-ter-vi-ning","reciclaje"],["pant","pant","depósito de envases"],["sopor","SUU-pur","basura"],["soprum","SUUP-rum","cuarto de basuras"],["matavfall","MAAT-aav-fal","residuos orgánicos"],
  ["papper","PA-per","papel"],["plast","plast","plástico"],["metall","me-TAL","metal"],["glas","glaas","vidrio"],["kartong","kar-TONG","cartón"]],
  frase: ["Du får pant för burkarna.","Te devuelven dinero por las latas.","Latas y botellas llevan «pant»: las devuelves en la máquina del súper y te dan un vale."] },
{ tema: "Ingredientes", palabras: [
  ["vitlök","VIIT-lök","ajo"],["salt","salt","sal"],["peppar","PE-par","pimienta"],["olivolja","u-LIIV-ol-ia","aceite de oliva"],["kryddor","KRÜ-dur","especias"],
  ["citron","si-TRUUN","limón"],["basilika","ba-SII-li-ka","albahaca"],["buljong","bul-IONG","caldo"],["vinäger","vi-NEH-ger","vinagre"],["mjöl","miöl","harina"]],
  frase: ["Har ni färsk basilika?","¿Tenéis albahaca fresca?","«Ni» es «vosotros»: en Suecia se tutea a todo el mundo."] },
{ tema: "Cocina sin gluten", palabras: [
  ["vete","VEH-te","trigo"],["havre","HAAV-re","avena"],["råg","rog","centeno"],["ris","riis","arroz"],["potatis","pu-TAA-tis","patata"],
  ["majs","mais","maíz"],["sallad","SA-lad","ensalada"],["knäckebröd","KNE-ke-bröd","pan crujiente sueco"],["glutenfritt bröd","glu-TEN-frit bröd","pan sin gluten"],["spår av","spor aav","puede contener trazas de"]],
  frase: ["Finns det glutenfritt bröd?","¿Hay pan sin gluten?","«Spår av vete» en una etiqueta = puede contener trazas de trigo."] },
{ tema: "Verbos de cocina", palabras: [
  ["laga mat","LAA-ga maat","cocinar"],["koka","KUU-ka","hervir"],["steka","STEH-ka","freír, hacer a la plancha"],["grädda","GRE-da","hornear"],["skära","SHEH-ra","cortar"],
  ["hacka","HA-ka","picar"],["blanda","BLAN-da","mezclar"],["värma","VER-ma","calentar"],["smaka","SMAA-ka","probar (sabor)"],["diska","DIS-ka","fregar los platos"]],
  frase: ["Jag lagar mat hemma varje dag.","Cocino en casa cada día.","«Varje» = cada: varje dag, varje vecka."] },
{ tema: "Restaurante", palabras: [
  ["meny","me-NÜ","carta"],["nota","NUU-ta","cuenta"],["vatten","VA-ten","agua"],["kaffe","KA-fe","café"],["öl","öl","cerveza"],
  ["vin","viin","vino"],["förrätt","FÖR-ret","entrante"],["huvudrätt","HUU-vud-ret","plato principal"],["efterrätt","EF-ter-ret","postre"],["dagens lunch","DAA-gens lunsh","menú del día"]],
  frase: ["Kan jag få notan, tack?","¿Me trae la cuenta, por favor?","«Dagens lunch» suele incluir ensalada, pan y café: la opción barata a mediodía."] },
{ tema: "El tiempo", palabras: [
  ["väder","VEH-der","tiempo (meteorología)"],["snö","snö","nieve"],["regn","regn","lluvia"],["kallt","kalt","frío"],["varmt","varmt","calor, caliente"],
  ["sol","suul","sol"],["vind","vind","viento"],["mörkt","mörkt","oscuro"],["minusgrader","MII-nus-graa-der","grados bajo cero"],["halt","halt","resbaladizo"]],
  frase: ["Det är halt ute idag.","Hoy resbala en la calle.","En invierno oirás mucho «halt»: hielo en la acera."] },
{ tema: "Días de la semana", palabras: [
  ["måndag","MON-da","lunes"],["tisdag","TIIS-da","martes"],["onsdag","UUNS-da","miércoles"],["torsdag","TUURS-da","jueves"],["fredag","FREH-da","viernes"],
  ["lördag","LÖR-da","sábado"],["söndag","SÖN-da","domingo"],["idag","i-DAAG","hoy"],["imorgon","i-MOR-on","mañana"],["igår","i-GOR","ayer"]],
  frase: ["Vi ses på måndag!","¡Nos vemos el lunes!","Los días se escriben en minúscula, como en español."] },
{ tema: "Las horas", palabras: [
  ["klocka","KLO-ka","reloj, hora"],["timme","TI-me","hora (60 min)"],["minut","mi-NUUT","minuto"],["halv","halv","media"],["kvart","kvart","cuarto"],
  ["morgon","MOR-on","mañana (parte del día)"],["kväll","kvel","tarde-noche"],["natt","nat","noche"],["tidigt","TII-dit","temprano"],["sent","sent","tarde"]],
  frase: ["Vi börjar klockan sju.","Empezamos a las siete.","Ojo: «halv åtta» son las 7:30, no las 8:30."] },
{ tema: "Salud", palabras: [
  ["läkare","LEH-ka-re","médico"],["apotek","a-pu-TEEK","farmacia"],["vårdcentral","VORD-sen-traal","centro de salud"],["ont","unt","dolor"],["feber","FEH-ber","fiebre"],
  ["förkyld","för-SHÜLD","resfriado"],["recept","re-SEPT","receta"],["sjuk","shuuk","enfermo"],["tandläkare","TAND-leh-ka-re","dentista"],["akuten","a-KUU-ten","urgencias"]],
  frase: ["Jag har ont i huvudet.","Me duele la cabeza.","«Ha ont i…» = «dolerle a uno…»: ont i magen, ont i ryggen."] },
{ tema: "En la farmacia", palabras: [
  ["värktabletter","VERK-ta-ble-ter","analgésicos"],["plåster","PLOS-ter","tirita"],["hostmedicin","HUUST-me-di-siin","jarabe para la tos"],["nässpray","NEES-sprei","spray nasal"],["receptfri","re-SEPT-frii","sin receta"],
  ["tablett","ta-BLET","pastilla"],["salva","SAL-va","pomada"],["allergi","a-ler-GII","alergia"],["biverkningar","BII-verk-ning-ar","efectos secundarios"],["apotekare","a-pu-TEE-ka-re","farmacéutico"]],
  frase: ["Har ni något mot förkylning?","¿Tienen algo para el resfriado?","En el súper también venden analgésicos básicos sin receta."] },
{ tema: "Banco y pagos", palabras: [
  ["konto","KON-tu","cuenta"],["Swisha","SVI-sha","pagar por Swish"],["faktura","fak-TUU-ra","factura"],["räkning","REEK-ning","recibo a pagar"],["överföring","Ö-ver-fö-ring","transferencia"],
  ["saldo","SAL-du","saldo"],["avgift","AAV-yift","tasa, comisión"],["autogiro","au-tu-SHII-ru","domiciliación"],["lån","lon","préstamo"],["pengar","PENG-ar","dinero"]],
  frase: ["Jag swishar dig pengarna.","Te paso el dinero por Swish.","Swish se ha convertido en verbo: «swisha» = pagar por el móvil."] },
{ tema: "Papeleo", palabras: [
  ["personnummer","pe-SHUUN-nu-mer","número personal"],["Skatteverket","SKA-te-ver-ket","Agencia Tributaria sueca"],["folkbokföring","FOLK-buk-fö-ring","empadronamiento"],["bankkonto","BANK-kon-tu","cuenta bancaria"],["BankID","BANK-ai-di","identificación electrónica"],
  ["blankett","blan-KET","formulario"],["ansökan","AN-sö-kan","solicitud"],["kontrakt","kon-TRAKT","contrato"],["skatt","skat","impuesto"],["underskrift","UN-der-skrift","firma"]],
  frase: ["Jag behöver ett personnummer.","Necesito un número personal.","Sin personnummer cuesta abrir una cuenta o tener BankID: es lo primero."] },
{ tema: "Preguntas", palabras: [
  ["vad","vaa","qué"],["vem","vem","quién"],["var","var","dónde"],["när","ner","cuándo"],["varför","VAR-för","por qué"],
  ["hur","huur","cómo"],["vilken","VIL-ken","cuál"],["hur många","huur MON-a","cuántos"],["hur mycket","huur MÜ-ke","cuánto"],["vart","vart","adónde"]],
  frase: ["Var ligger närmaste mataffär?","¿Dónde está el supermercado más cercano?","«Var» es dónde estás; «vart» es adónde vas."] },
{ tema: "Verbos básicos", palabras: [
  ["vara","VAA-ra","ser, estar"],["ha","ha","tener"],["göra","YÖ-ra","hacer"],["gå","go","ir (andando)"],["komma","KO-ma","venir"],
  ["säga","SEI-a","decir"],["se","se","ver"],["vilja","VIL-ia","querer"],["kunna","KU-na","poder, saber"],["behöva","be-HÖ-va","necesitar"]],
  frase: ["Jag vill lära mig svenska.","Quiero aprender sueco.","Los verbos no cambian con la persona: jag vill, du vill, vi vill."] },
{ tema: "Adjetivos", palabras: [
  ["stor","stuur","grande"],["liten","LII-ten","pequeño"],["ny","nü","nuevo"],["gammal","GA-mal","viejo"],["bra","braa","bueno, bien"],
  ["dålig","DOO-lig","malo"],["snabb","snab","rápido"],["långsam","LONG-sam","lento"],["dyr","düür","caro"],["billig","BI-lig","barato"]],
  frase: ["Det är för dyrt.","Es demasiado caro.","Con «det» el adjetivo toma -t: dyr → dyrt, stor → stort."] },
{ tema: "La ciudad", palabras: [
  ["gata","GAA-ta","calle"],["torg","tori","plaza"],["affär","a-FEER","tienda"],["bank","bank","banco"],["sjukhus","SHUUK-huus","hospital"],
  ["kyrka","SHÜR-ka","iglesia"],["park","park","parque"],["bibliotek","bi-bli-u-TEEK","biblioteca"],["centrum","SEN-trum","centro"],["Systembolaget","süs-TEEM-buu-laa-get","tienda estatal de alcohol"]],
  frase: ["Hur kommer jag till centrum?","¿Cómo llego al centro?","El alcohol de más de 3,5 % solo se vende en Systembolaget."] },
{ tema: "Tiempo libre", palabras: [
  ["träning","TREH-ning","entrenamiento"],["löpning","LÖP-ning","correr (running)"],["gym","yüm","gimnasio"],["bok","buuk","libro"],["musik","mu-SIIK","música"],
  ["film","film","película"],["promenad","pru-me-NAAD","paseo"],["skidor","SHII-dur","esquís"],["bastu","BAS-tu","sauna"],["helg","heli","fin de semana"]],
  frase: ["Vad gör du i helgen?","¿Qué haces el fin de semana?","Pregunta típica del viernes en la oficina."] },
{ tema: "Cómo te sientes", palabras: [
  ["glad","glaad","contento"],["ledsen","LE-sen","triste"],["trött","tröt","cansado"],["hungrig","HUNG-rig","con hambre"],["stressad","STRE-sad","estresado"],
  ["nervös","ner-VÖS","nervioso"],["lugn","lungn","tranquilo"],["arg","ari","enfadado"],["rädd","red","asustado"],["nöjd","nöid","satisfecho"]],
  frase: ["Jag är trött efter jobbet.","Estoy cansado después del trabajo.","«Glad» no es solo «alegre»: también «contento» o «feliz»."] },
{ tema: "Familia y personas", palabras: [
  ["familj","fa-MILI","familia"],["mamma","MA-ma","mamá"],["pappa","PA-pa","papá"],["bror","bruur","hermano"],["syster","SÜS-ter","hermana"],
  ["mormor","MUR-mur","abuela (materna)"],["farmor","FAR-mur","abuela (paterna)"],["flickvän","FLIK-ven","novia"],["vän","ven","amigo"],["barn","baarn","niño, hijo"]],
  frase: ["Min familj bor i Spanien.","Mi familia vive en España.","«Mormor» es la madre de la madre; «farmor», la madre del padre."] },
{ tema: "En la oficina", palabras: [
  ["möte","MÖ-te","reunión"],["kollega","ko-LEH-ga","compañero de trabajo"],["chef","shef","jefe"],["lunch","lunsh","comida (de mediodía)"],["fika","FII-ka","pausa para el café"],
  ["dator","DAA-tor","ordenador"],["skrivbord","SKRIIV-burd","escritorio"],["projekt","pro-SHEKT","proyecto"],["semester","se-MES-ter","vacaciones"],["lön","lön","sueldo"]],
  frase: ["Ska vi ta en fika?","¿Hacemos una pausa para el café?","La fika es casi sagrada en Suecia: café y algo dulce con los compañeros."] },
{ tema: "Colores", palabras: [
  ["röd","röd","rojo"],["blå","blo","azul"],["gul","guul","amarillo"],["grön","grön","verde"],["svart","svart","negro"],
  ["vit","viit","blanco"],["grå","gro","gris"],["brun","bruun","marrón"],["orange","o-RANSH","naranja"],["rosa","RUU-sa","rosa"]],
  frase: ["Huset är rött.","La casa es roja.","Las casas rojas con marcos blancos son el clásico sueco."] },
{ tema: "Algo de obra", palabras: [
  ["betong","be-TONG","hormigón"],["armering","ar-MEH-ring","armadura"],["balk","balk","viga"],["pelare","PEH-la-re","pilar"],["ritning","RIIT-ning","plano (dibujo)"],
  ["bygglov","BÜG-lov","licencia de obra"],["skyddshjälm","SHÜDS-yelm","casco de seguridad"],["kran","kraan","grúa"],["ställning","STEL-ning","andamio"],["varselväst","VAR-sel-vest","chaleco reflectante"]],
  frase: ["Du måste bära hjälm här.","Aquí tienes que llevar casco.","Aunque en obra se hable inglés, los carteles de seguridad suelen estar en sueco."] },
{ tema: "Frases de supervivencia", palabras: [
  ["Jag förstår inte","ia för-STOR in-te","no entiendo"],["Kan du upprepa?","kan du UP-re-pa","¿puedes repetir?"],["Vad betyder det?","vaa be-TÜ-der de","¿qué significa eso?"],
  ["Jag pratar lite svenska","ia PRAA-tar LII-te SVENS-ka","hablo un poco de sueco"],["ingen fara","ING-en FAA-ra","no pasa nada"],["lycka till","LÜ-ka til","buena suerte"],
  ["ha det bra","ha de braa","que te vaya bien"],["självklart","SHELV-klart","claro, por supuesto"],["precis","pre-SIIS","exacto"],["kanske","KAN-she","quizás"]],
  frase: ["Kan du prata lite långsammare?","¿Puedes hablar un poco más despacio?","La frase que más vas a usar las primeras semanas."] }
];
