const axios = require('axios');

async function registrarCita(datos) {
    const response = await axios.post('https://api.fake.com/registrarCita', datos);
    return response.data;
}

async function cancelarCita(id) {
    const response = await axios.delete(`https://api.fake.com/cancelarCita/${id}`);
    return response.data;
}

async function actualizarCita(id, datos) {
    const response = await axios.put(`https://api.fake.com/actualizarCita/${id}`, datos);
    return response.data;
}

module.exports = {
    registrarCita,
    cancelarCita,
    actualizarCita
};