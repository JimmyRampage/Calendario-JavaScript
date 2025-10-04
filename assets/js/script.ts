// SELECTOR
const SELECTOR_ANIO = document.getElementById('selector-anio') as HTMLSelectElement;
const CONTAINER_CAL = document.getElementById('container-calendario') as HTMLDivElement;
const DIAS = ['D', 'L', 'M', 'X', 'J', 'V', 'S']
const DIAS_2 = ['L', 'M', 'X', 'J', 'V', 'S', 'D']

const FIESTAS = [{"dia":"1","mes":"0","fiesta":"Año nuevo","color":"#00ff2f80"},
                {"dia":"6","mes":"0","fiesta":"Epifanía del Señor","color":"#00ff2f80"},
                {"dia":"24","mes":"2","fiesta":"Jueves Santo","color":"#0000ff80"},
                {"dia":"25","mes":"2","fiesta":"Viernes Santo","color":"#00ff2f80"},
                {"dia":"2","mes":"4","fiesta":"Día de la Comunidad de Madrid","color":"#0000ff80"},
                {"dia":"16","mes":"4","fiesta":"San Isidro","color":"#ff73ce80"},
                {"dia":"25","mes":"6","fiesta":"Santiago Apóstol","color":"#0000ff80"},
                {"dia":"15","mes":"7","fiesta":"Asunción de la Virgen","color":"#00ff2f80"},
                {"dia":"12","mes":"9","fiesta":"Fiesta Nacional Española","color":"#00ff2f80"},
                {"dia":"1","mes":"10","fiesta":"Día de Todos los Santos","color":"#00ff2f80"},
                {"dia":"9","mes":"10","fiesta":"La Almudena","color":"#ff73ce80"},
                {"dia":"6","mes":"11","fiesta":"Día de la Constitución Española","color":"#00ff2f80"},
                {"dia":"8","mes":"11","fiesta":"Inmaculada Concepción","color":"#00ff2f80"},
                {"dia":"26","mes":"11","fiesta":"Natividad del Señor","color":"#0000ff80"},
                {"dia":"25","mes":"11","fiesta":"Navidad","color":"#ff0000b9"},
                {"dia":"5","mes":"8","fiesta":"Cumpleaños Jim","color":"#ebd741"},
                {"dia":"18","mes":"0","fiesta":"Cumpleaños Mari","color":"#9b5098"}
                ];

const FECHA_AHORA: Date = new Date();

// Agrega los años al selector
function agregarAnios():void {
    const anioActual: number = FECHA_AHORA.getFullYear();

    // realizar el ciclo para rellenar los años
    for (let i = anioActual -10; i <= anioActual + 10; i++) {
        let option = document.createElement('option');
        option.textContent = i.toString();
        option.value = i.toString();
        SELECTOR_ANIO.appendChild(option);
    }
    SELECTOR_ANIO.selectedIndex = 10;
    // Agregando listener
    SELECTOR_ANIO.addEventListener('change', (event) => {
        const target = event.target as HTMLSelectElement;
        while (CONTAINER_CAL.firstChild) {
            CONTAINER_CAL.removeChild(CONTAINER_CAL.firstChild)
        }
        crearAnio(parseInt(target.value));
    });
}

// Crea un mes del calendario, se entrega el mes y el año
function crearMes(anio:number, mes:number): void{
    let fechaMes = new Date(anio, mes, 1);

    let mesDiv = document.createElement('div');
    mesDiv.id = `${fechaMes.getFullYear()}-${fechaMes.getMonth() + 1}`;
    mesDiv.classList.add('mes');

    // Crea la tabla que contendra los días
    let tabla = document.createElement('table');
    let caption = document.createElement('caption');
    caption.textContent = `${fechaMes.toLocaleDateString('es-CL', {month: 'long'})}`;
    tabla.appendChild(caption);

    // Crea los encabezados de la tabla
    let tablaHead = document.createElement('thead');
    tablaHead.id = 'thead-mes';
    for (let i = 0; i < DIAS_2.length; i++) {
        let th = document.createElement('th');
        th.id = i.toString();
        th.textContent = DIAS_2[i];
        tablaHead.appendChild(th);
    }
    tabla.appendChild(tablaHead);

    // Crea el cuerpo de la tabla
    let tablaBody = document.createElement('tbody');
    // selector del thead para referenciar las posiciones
    while(fechaMes.getMonth() == mes) {
        let tr = document.createElement('tr');
        // relleno el tr
        for (let i = 1; i <= 7; i++) {
            let iaux: number = 7

            let td = document.createElement('td');
            if (i != (fechaMes.getDay() == 0 ? iaux : fechaMes.getDay())) {
                td.textContent = '';
                td.style.pointerEvents = 'none';
                td.classList.add(`day-${i}`);
                tr.appendChild(td);
                continue;
            } else if (fechaMes.getMonth() == mes) {
                td.id = `${fechaMes.getFullYear()}-${fechaMes.getMonth()}-${fechaMes.getDate()}`;
                td.textContent = fechaMes.getDate().toString();
                if (i == 7) {td.style.backgroundColor = '#ff000080'}
                td.classList.add(`day-${i}`);
                tr.appendChild(td);
            }
            fechaMes.setDate(fechaMes.getDate() + 1);
        }
        tablaBody.appendChild(tr);
    }

    tabla.appendChild(tablaBody);
    mesDiv.appendChild(tabla);
    CONTAINER_CAL.appendChild(mesDiv);

}

// Crear año
function crearAnio(anio:number): void {
    for (let i = 0; i < 12; i++) {
        crearMes(anio, i);
    }
    // incluir feriados
    for (const element of FIESTAS) {
        let festivo = document.getElementById(`${anio}-${element.mes}-${element.dia}`) as HTMLTableCellElement;
        festivo.setAttribute('title', element.fiesta);
        festivo.style.backgroundColor = element.color;
    }
}

window.onload = () => {
    agregarAnios();
    crearAnio(parseInt(SELECTOR_ANIO.value))
}