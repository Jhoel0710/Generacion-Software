const nock = require('nock');
const {registrarCita} = require('./endpoints');
const {cancelarCita} = require('./endpoints');
const {actualizarCita} = require('./endpoints');


test('registrar cita', async () => {
    const nuevaCita = {
        fecha: '2026-03-24',
        hora: '11:30',
        // en minutos
        duracion: 60,
        email: 'pablo@gmail.com',
        id: 1
    };
    nock('https://api.fake.com')
        .post('/registrarCita', nuevaCita)
        .reply(200, {
            mensaje: 'Cita registrada',
            cita: nuevaCita
        });

    const data = await registrarCita(nuevaCita);

    expect(data).toEqual({
        mensaje: 'Cita registrada',
        cita: nuevaCita
    });
});






test('cancelarCita', async () => {
    const id = 1;

    nock('https://api.fake.com')
        .delete(`/cancelarCita/${id}`)
        .reply(200, {
            mensaje: 'Cita cancelada',
            id
        });

    const data = await cancelarCita(id);

    expect(data).toEqual({
        mensaje: 'Cita cancelada',
        id
    });
});








test('actualizarCita', async () => {
    const id = 1;
    const datosActualizados = {
        fecha: '2026-03-25',
        hora: '11:00',
        duracion: 45,
        email: 'nuevo@gmail.com'
    };

    nock('https://api.fake.com')
        .put(`/actualizarCita/${id}`, datosActualizados)
        .reply(200, {
            mensaje: 'Cita actualizada',
            cita: {
                id,
                ...datosActualizados
            }
        });

    const data = await actualizarCita(id, datosActualizados);

    expect(data).toEqual({
        mensaje: 'Cita actualizada',
        cita: {
            id,
            ...datosActualizados
        }
    });
});
