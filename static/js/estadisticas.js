// obtiene del documento el boton para volver al inicio
const iniciobtn = document.getElementById("goinicio-btn");

// funcion para volver a la pagina de inicio
const goinicio = () => {
    window.location.href = "/";
}

// controla el evento de click del boton para volver al inicio
iniciobtn.addEventListener("click", goinicio);



document.addEventListener("DOMContentLoaded", function() {
    // grafico 1
    fetch('/datos_1')
        .then(response  => {
            if (!response.ok) {
                throw new Error("Error en la respuesta del servidor");
            }
            return response.json();
        })
        .then(data => {
            const fechas = data.fechas;
            const cantidades = data.cantidades;

            Highcharts.chart('grafico1', {
                chart: { type: 'line' },
                title: { 
                    text: 'Avisos de adopción por día'
                },
                xAxis: {
                    categories: fechas,
                    title: { text: 'Fecha' }
                },
                yAxis: {
                    title: { text: 'Cantidad de avisos' },
                    min: 0
                },
                tooltip: { shared: true, valueSuffix: ' avisos' },
                series: [{ name: 'Avisos', data: cantidades, color: '#4bc0c0' }],
                plotOptions: {
                    line: {
                        dataLabels: { enabled: true },
                        enableMouseTracking: true
                    }
                }
            });
        })
        .catch(error => console.error('Error al cargar datos:', error));


    

    // grafico 2
    fetch('/datos_2')
        .then(response  => {
            if (!response.ok) {
                throw new Error("Error en la respuesta del servidor");
            }
            return response.json();
        })
        .then(data => {
        
            const hcData = data.map(item => ({
                name: item.name, 
                y: Number(item.y)
            }));

            Highcharts.chart('grafico2', {
                chart: { type: 'pie' },
                title: { text: 'Cantidad de avisos por mascota', useHTML: true, align: 'center', verticalAlign: 'top' },
                subtitle: { text: '', useHTML: true, align: 'center' },
                caption: { text: '', useHTML: true, align: 'left' },
                tooltip: { pointFormat: '{series.name}: <b>{point.y}</b>' },
                plotOptions: {
                    pie: { allowPointSelect: true, cursor: 'pointer', dataLabels: { enabled: true, format: '<b>{point.name}</b>: {point.y}' } }
                },
                series: [{ name: 'Cantidad', colorByPoint: true, data: hcData }],
                legend: { align: 'center', verticalAlign: 'bottom', layout: 'horizontal' }
            });
        })
        .catch(error => console.error('Error al cargar datos:', error));


    // grafico 3
    fetch('/datos_3')
        .then(response  => {
            if (!response.ok) {
                throw new Error("Error en la respuesta del servidor");
            }
            return response.json();
        })
        .then(data => {
            const nombresMeses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
            const meses = data.map(d => nombresMeses[ Number(d.mes) - 1 ]);
            const perros = data.map(d => Number(d.perro) || 0);
            const gatos = data.map(d => Number(d.gato) || 0);
            console.log(perros)

            Highcharts.chart('grafico3', {
                chart: { type: 'column' },
                title: { text: 'Avisos por mes y por mascota', useHTML: true, align: 'center', verticalAlign: 'top' },
                subtitle: { text: '', useHTML: true, align: 'center' },
                caption: { text: '', useHTML: true, align: 'left' },
                xAxis: { categories: meses, title: { text: 'Mes' } },
                yAxis: { title: { text: 'Cantidad de avisos' }, min: 0 },
                tooltip: { shared: true },
                plotOptions: { column: { grouping: true, shadow: false } },
                series: [
                    { name: 'Gato', data: gatos },
                    { name: 'Perro', data: perros }
                ],
                legend: { align: 'center', verticalAlign: 'bottom', layout: 'horizontal' }
            });
        })
        .catch(error => console.error('Error al cargar datos:', error));
});
    