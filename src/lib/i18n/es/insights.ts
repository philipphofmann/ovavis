/** Spanish strings for the insights area. Keys are the exact English text. */

const times: [string, string][] = [
  ["much more common", "mucho más frecuente"],
  ["about three times as common", "unas tres veces más frecuente"],
  ["about twice as common", "aproximadamente el doble de frecuente"],
  ["more common", "más frecuente"],
];
const places: [string, string][] = [
  ["your period", "durante tu periodo"],
  ["the follicular phase", "en la fase folicular"],
  ["the fertile window", "en la ventana fértil"],
  ["the days around ovulation", "en los días alrededor de la ovulación"],
  ["the luteal phase", "en la fase lútea"],
];

/** One whole sentence per combination, so Spanish can order the parts its own way. */
const differences: Record<string, string> = {};
for (const [te, td] of times) for (const [pe, pd] of places) differences["{label} is " + te + " in " + pe + "."] = "{label} es " + td + " " + pd + ".";

export const insights: Record<string, string> = {
  ...differences,

  // Calendar
  "Calendar": "Calendario",
  "Today": "Hoy",
  "Done": "Listo",
  "Edit period": "Editar periodo",
  "Legend": "Leyenda",
  "Period": "Periodo",
  "Predicted": "Prevista",
  "Fertile": "Fértil",
  "Ovulation": "Ovulación",
  "Notes": "Notas",
  "Tap days to mark your period.": "Toca los días para marcar tu periodo.",
  "Rough estimates. Dates may shift by several days.": "Son estimaciones aproximadas. Las fechas pueden variar varios días.",
  "period": "periodo",
  "predicted period": "periodo previsto",
  "fertile window": "ventana fértil",
  "predicted ovulation": "ovulación prevista",
  "has notes": "tiene notas",
  "today": "hoy",

  // Insights
  "Insights": "Análisis",
  "What your history says, from data on this phone only.": "Lo que dice tu historial, con datos que solo están en este teléfono.",
  "Log one more period": "Registrar un periodo más",
  "Log {n} periods": "Registrar {n} periodos",
  "Insights need two logged periods to measure one full cycle. Start with your latest one, then add the one before it.":
    "El análisis necesita dos periodos registrados para medir un ciclo completo. Empieza por el más reciente y añade después el anterior.",
  "You have logged 1 period. One more gives you your first full cycle, and with it your averages and a chart.":
    "Has registrado 1 periodo. Con uno más tendrás tu primer ciclo completo y, con él, tus promedios y un gráfico.",
  "Log a period day": "Registrar un día de periodo",
  "Summary": "Resumen",
  "Average cycle": "Ciclo promedio",
  "Average period": "Periodo promedio",
  "days": "días",
  "Variation": "Variación",
  "Cycles counted": "Ciclos contados",
  "Cycle history": "Historial de ciclos",
  "Bar chart of your last {n} cycles. Each bar shows cycle length with the period part in pink.":
    "Gráfico de barras de tus últimos {n} ciclos. Cada barra muestra la duración del ciclo y la parte del periodo en rosa.",
  "Cycle from {date}, {len} days, period {pl} days, left out of predictions":
    "Ciclo del {date}, {len} días, periodo de {pl} días, excluido de las predicciones",
  "Cycle from {date}, {len} days, period {pl} days": "Ciclo del {date}, {len} días, periodo de {pl} días",
  "Left out": "Excluido",
  "Period days": "Días de periodo",
  "Cycle days": "Días del ciclo",
  "Shaded band is {min} to {max} days. Tap a cycle for options.": "La banda sombreada va de {min} a {max} días. Toca un ciclo para ver opciones.",
  "Leave out of predictions": "Excluir de las predicciones",
  "Shaded band is {min} to {max} days. Tap or drag across a cycle for options.": "La banda sombreada va de {min} a {max} días. Toca o desliza sobre un ciclo para ver opciones.",
  "Started {date}": "Empezó el {date}",
  "{len} days, {pl} period days": "{len} días, {pl} días de periodo",
  "Cycle from {date}, {len} days with {pl} period days. Use this after illness or travel.":
    "Ciclo del {date}, {len} días con {pl} días de periodo. Usa esta opción después de una enfermedad o un viaje.",
  "Temperature": "Temperatura",
  "Basal body temperature from {from} to {to}. Period days are shaded pink.": "Temperatura basal del {from} al {to}. Los días de periodo aparecen sombreados en rosa.",
  "Coverline": "Línea de referencia",
  "Temperature in °C": "Temperatura en °C",
  "Your temperature rise points to ovulation on {date}.": "El aumento de tu temperatura indica una ovulación el {date}.",
  "Your positive test points to ovulation on {date}.": "Tu prueba positiva indica una ovulación el {date}.",
  "No temperature rise found yet. It takes three high readings after six lower ones.":
    "Todavía no se ha detectado un aumento de temperatura. Hacen falta tres valores altos después de seis más bajos.",
  "Next periods": "Próximos periodos",
  "{from} to {to}": "Del {from} al {to}",
  "around {date}": "hacia el {date}",
  "Show fewer": "Mostrar menos",
  "Show all {n}": "Mostrar los {n}",
  "Ranges widen further out because small differences add up.": "Los rangos se amplían a medida que se alejan en el tiempo, porque las pequeñas diferencias se acumulan.",

  // Cycle notes
  "Cycle notes": "Notas del ciclo",
  "Based on your last {n} cycles.": "Según tus últimos {n} ciclos.",
  "Based on your last {n} cycles. These notes compare numbers with common ranges. They are not a diagnosis.":
    "Según tus últimos {n} ciclos. Estas notas comparan cifras con rangos habituales. No son un diagnóstico.",
  "Cycle notes are paused during pregnancy.": "Las notas del ciclo se pausan durante el embarazo.",
  "Cycle notes need {min} completed cycles. Log 1 more period to see them.":
    "Las notas del ciclo necesitan {min} ciclos completos. Registra 1 periodo más para verlas.",
  "Cycle notes need {min} completed cycles. Log {need} more periods to see them.":
    "Las notas del ciclo necesitan {min} ciclos completos. Registra {need} periodos más para verlas.",
  "Cycle length outside the usual range": "Duración del ciclo fuera del rango habitual",
  "{hits} of your last {n} cycles lasted fewer than {min} or more than {max} days. The usual range for adults is {min} to {max} days.":
    "{hits} de tus últimos {n} ciclos duraron menos de {min} o más de {max} días. En personas adultas, lo habitual es entre {min} y {max} días.",
  "If this keeps happening, mention it at your next check-up.": "Si sigue ocurriendo, coméntalo en tu próxima revisión.",
  "Cycle length varies a lot": "La duración del ciclo varía mucho",
  "Your shortest cycle lasted {short} days and your longest {long} days. That is {spread} days apart. Up to {max} days is usual.":
    "Tu ciclo más corto duró {short} días y el más largo {long} días. Hay {spread} días de diferencia. Hasta {max} días es habitual.",
  "If your cycles stay this uneven for a few months, mention it at a check-up.":
    "Si tus ciclos siguen siendo así de irregulares durante varios meses, coméntalo en una revisión.",
  "Long periods": "Periodos largos",
  "{hits} of your last {n} cycles had bleeding for more than {max} days.":
    "En {hits} de tus últimos {n} ciclos, el sangrado duró más de {max} días.",
  "If long periods continue, mention it at your next check-up.": "Si los periodos siguen siendo largos, coméntalo en tu próxima revisión.",
  "No period for a long time": "Hace mucho que no tienes el periodo",
  "Your last logged period started {n} days ago.": "Tu último periodo registrado empezó hace {n} días.",
  "If you are not pregnant, talk to a doctor or midwife. A pregnancy test is a simple first step if one could apply.":
    "Si no hay un embarazo, habla con un profesional sanitario. Una prueba de embarazo es un primer paso sencillo si existe esa posibilidad.",
  "Many heavy days": "Muchos días de flujo abundante",
  "In {hits} of your last {n} cycles you logged heavy flow on {days} or more days.":
    "En {hits} de tus últimos {n} ciclos registraste flujo abundante durante {days} días o más.",
  "Talk to a doctor if heavy flow disrupts your day, if you soak a pad or tampon every hour for several hours, or if you feel dizzy or very tired.":
    "Habla con un profesional sanitario si el flujo abundante te complica el día, si empapas una compresa o un tampón cada hora durante varias horas, o si sientes mareo o mucho cansancio.",
  "Spotting between periods": "Manchado entre periodos",
  "You logged spotting outside your period in {hits} of your last {n} cycles.":
    "Registraste manchado fuera del periodo en {hits} de tus últimos {n} ciclos.",
  "If it keeps happening, or you also have pain, mention it at your next check-up.":
    "Si sigue ocurriendo, o si además tienes dolor, coméntalo en tu próxima revisión.",
  "Changes in cycle length are common in perimenopause, so those checks are off.":
    "Los cambios en la duración del ciclo son frecuentes en la perimenopausia, así que estas comprobaciones están desactivadas.",
  "Your cycles are within the usual range.": "Tus ciclos están dentro del rango habitual.",

  // Variation
  "Your cycles are very regular. Length changes by about {sd} days from one cycle to the next.":
    "Tus ciclos son muy regulares. La duración cambia unos {sd} días de un ciclo al siguiente.",
  "Your cycle length changes by about {sd} days from one cycle to the next. That is common.":
    "La duración de tu ciclo cambia unos {sd} días de un ciclo al siguiente. Es algo habitual.",
  "Your cycle length changes by about {sd} days from one cycle to the next. Predictions get a wider range.":
    "La duración de tu ciclo cambia unos {sd} días de un ciclo al siguiente. Por eso las predicciones tienen un rango más amplio.",

  // Symptom patterns
  "Symptom patterns": "Patrones de síntomas",
  "No symptoms logged on cycle days 1 to {days} yet.": "Todavía no hay síntomas registrados en los días del ciclo 1 a {days}.",
  "Symptoms by cycle day": "Síntomas por día del ciclo",
  "Grid of {rows} symptoms over cycle days 1 to {days}, from {used} cycles.":
    "Cuadrícula de {rows} síntomas en los días del ciclo 1 a {days}, a partir de {used} ciclos.",
  "Period 1 day": "Periodo de 1 día",
  "Period {n} days": "Periodo de {n} días",
  "Ovulation about day {n}": "Ovulación hacia el día {n}",
  "Ovulation day {n}": "Ovulación el día {n}",
  "Cycle day": "Día del ciclo",
  "{n} of {total} cycles": "{n} de {total} ciclos",
  "Few cycles to all cycles": "De pocos ciclos a todos",
  "Based on 1 cycle. Tap a row for details.": "Según 1 ciclo. Toca una fila para ver los detalles.",
  "Based on {n} cycles. Tap a row for details.": "Según {n} ciclos. Toca una fila para ver los detalles.",
  "No symptom repeats on the same day yet. Keep logging.": "Todavía no hay ningún síntoma que se repita el mismo día. Sigue registrando.",
  "day {n}": "día {n} del ciclo",
  "day {from} to {to}": "días {from} a {to} del ciclo",
  "You logged {name} in {n} of {total} cycles. No single day stands out yet.":
    "Registraste {name} en {n} de {total} ciclos. Todavía no destaca ningún día en concreto.",
  "You logged {name} on day {day} in {hit} of {of} cycles.": "Registraste {name} el día {day} del ciclo en {hit} de {of} ciclos.",
  "You logged {name} on day {from} to {to} in {hit} of {of} cycles.":
    "Registraste {name} entre los días {from} y {to} del ciclo en {hit} de {of} ciclos.",
  "Symptom patterns need at least {min} completed cycles. You have {n} so far.":
    "Los patrones de síntomas necesitan al menos {min} ciclos completos. Por ahora tienes {n}.",

  // Trends
  "Mood, energy and sleep by phase": "Ánimo, energía y sueño por fase",
  "Log mood, energy or sleep on a few days to see how they change through your cycle.":
    "Registra tu ánimo, energía o sueño durante algunos días para ver cómo cambian a lo largo del ciclo.",
  "Percent of days you logged {name}. A dash means fewer than 4 logged days.":
    "Porcentaje de días en que registraste {name}. Un guion significa menos de 4 días registrados.",
  "Mood": "Estado de ánimo",
  "Energy": "Energía",
  "Sleep": "Sueño",
  "Happiness": "Alegría",
  "Calm": "Calma",
  "Sensitivity": "Sensibilidad",
  "Sadness": "Tristeza",
  "Anxiety": "Ansiedad",
  "Irritability": "Irritabilidad",
  "PMS mood": "Ánimo de SPM",
  "High energy": "Mucha energía",
  "Normal energy": "Energía normal",
  "Low energy": "Poca energía",
  "Exhaustion": "Agotamiento",
  "Good sleep": "Buen sueño",
  "Too little sleep": "Poco sueño",
  "Restless sleep": "Sueño inquieto",
  "Insomnia": "Insomnio",
  "Follicular": "Folicular",
  "Luteal": "Lútea",
  "Not enough data yet. Log {name} in at least {n} cycles.": "Todavía no hay datos suficientes. Registra {name} en al menos {n} ciclos.",
  "Not enough data yet to show a clear difference between phases.": "Todavía no hay datos suficientes para mostrar una diferencia clara entre fases.",
  "{phase} {n} percent": "{phase} {n} por ciento",
  "{label}, {cells}": "{label}, {cells}",
  "{label}, too few days": "{label}, muy pocos días",
  "{cat} by phase, share of logged days.": "{cat} por fase, proporción de los días registrados.",
  "{cat} by phase. Nothing logged yet.": "{cat} por fase. Todavía no hay nada registrado.",

  // Report
  "Late": "Con retraso",
  "Unknown": "Desconocido",
  "Fertile window": "Ventana fértil",
  "Doctor report": "Informe para consulta médica",
  "Range": "Periodo de tiempo",
  "Last {n} cycles": "Últimos {n} ciclos",
  "Print or save as PDF": "Imprimir o guardar como PDF",
  "Close": "Cerrar",
  "Cycle report": "Informe del ciclo",
  "No complete cycles logged yet": "Todavía no hay ciclos completos registrados",
  "Created {date} with {app}": "Creado el {date} con {app}",
  "Cycles": "Ciclos",
  "No data": "Sin datos",
  "1 day": "1 día",
  "{n} days": "{n} días",
  "{min} and {max} days": "{min} y {max} días",
  "Shortest and longest": "Más corto y más largo",
  "Start": "Inicio",
  "Cycle length": "Duración del ciclo",
  "Period length": "Duración del periodo",
  "Short": "Corto",
  "Long": "Largo",
  "1 of {total} cycles falls outside {min} to {max} days.": "1 de {total} ciclos queda fuera del rango de {min} a {max} días.",
  "{n} of {total} cycles fall outside {min} to {max} days.": "{n} de {total} ciclos quedan fuera del rango de {min} a {max} días.",
  "All cycles fall within {min} to {max} days.": "Todos los ciclos están dentro del rango de {min} a {max} días.",
  "Most frequent symptoms": "Síntomas más frecuentes",
  "Symptom": "Síntoma",
  "Days logged": "Días registrados",
  "Usual phase": "Fase habitual",
  "No symptoms logged in this range.": "No hay síntomas registrados en este periodo de tiempo.",
  "Basal body temperature": "Temperatura basal",
  "Basal body temperature chart": "Gráfico de temperatura basal",
  "{from} to {to}, {n} readings.": "Del {from} al {to}, {n} mediciones.",
  "Medication and supplements": "Medicamentos y suplementos",
  "{n} more": "{n} más",
  "{n} days changed": "{n} días modificados",
  "Created from self-tracked data. Cycle lengths come from logged bleeding days. It does not replace a medical assessment.":
    "Creado a partir de datos de seguimiento propio. La duración de los ciclos sale de los días de sangrado registrados. No sustituye una valoración médica.",

  // Everything you track
  "Everything you track": "Todo lo que registras",
  "Other": "Otros",
  "Tags you log on at least {n} days in your last {cycles} cycles show up here.": "Aquí aparecen las etiquetas que registras al menos {n} días en tus últimos {cycles} ciclos.",
  "Mostly during your period": "Sobre todo durante tu periodo",
  "Mostly in the follicular phase": "Sobre todo en la fase folicular",
  "Mostly in the fertile window": "Sobre todo en la ventana fértil",
  "Mostly around ovulation": "Sobre todo alrededor de la ovulación",
  "Mostly in the luteal phase": "Sobre todo en la fase lútea",
  "Mostly when your period is late": "Sobre todo cuando el periodo se retrasa",

  // Flow chart
  "Flow and pain": "Flujo y dolor",
  "Pain {level}": "Dolor {level}",
  "No flow logged": "Sin flujo registrado",
  "Cycle from {date}": "Ciclo del {date}",
  "Spotting to heavy": "De manchado a abundante",
  "Dots show pain": "Los puntos indican dolor",
  "Your heaviest day is usually day {n}.": "Tu día de flujo más abundante suele ser el día {n}.",
};
