import React, { useState } from 'react';
import axios from 'axios';

function App() {
  // Estado para controlar los campos del formulario
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    telefonoContacto: '',
    telefonoSecundario: '',
    correoElectronico: '',
    ninos: [
      {
        nombreCompleto: '',
        fechaNacimiento: '',
        grupo: 'Párvulos', // Grupo por defecto
        alergiasOAlimentos: ''
      }
    ]
  });

  const [mensaje, setMensaje] = useState('');

  // Manejar cambios en los datos del Tutor
  const handleTutorChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Manejar cambios en los datos del Niño
  const handleNinoChange = (e) => {
    const { name, value } = e.target;
    const nuevosNinos = [...formData.ninos];
    nuevosNinos[0][name] = value; // Modificamos el primer niño por ahora
    setFormData({ ...formData, ninos: nuevosNinos });
  };

  // Enviar los datos a Spring Boot
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Hacemos la petición POST al backend de Java
      const response = await axios.post('http://localhost:8080/api/registrar', formData);
      if (response.status === 200) {
        setMensaje('¡Registro guardado con éxito en la base de datos! 🎉');
        // Limpiar formulario
        setFormData({
          nombreCompleto: '', telefonoContacto: '', telefonoSecundario: '', correoElectronico: '',
          ninos: [{ nombreCompleto: '', fechaNacimiento: '', grupo: 'Párvulos', alergiasOAlimentos: '' }]
        });
      }
    } catch (error) {
      console.error("Error al registrar:", error);
      setMensaje('Hubo un error al conectar con el servidor. ❌');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Inscripción - Escuela Bíblica de Vacaciones ⛪</h2>

      {mensaje && <p style={{ padding: '10px', background: '#e0f7fa', borderRadius: '5px', color: '#006064' }}>{mensaje}</p>}

      <form onSubmit={handleSubmit}>
        {/* SECCIÓN DEL TUTOR */}
        <h3>Datos del Padre o Tutor</h3>
        <div style={{ marginBottom: '10px' }}>
          <label>Nombre Completo del Tutor: </label>
          <input type="text" name="nombreCompleto" value={formData.nombreCompleto} onChange={handleTutorChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Teléfono de Contacto: </label>
          <input type="text" name="telefonoContacto" value={formData.telefonoContacto} onChange={handleTutorChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>

        <hr style={{ margin: '20px 0' }} />

        {/* SECCIÓN DEL NIÑO */}
        <h3>Datos del Niño(a)</h3>
        <div style={{ marginBottom: '10px' }}>
          <label>Nombre Completo del Niño: </label>
          <input type="text" name="nombreCompleto" value={formData.ninos[0].nombreCompleto} onChange={handleNinoChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Fecha de Nacimiento: </label>
          <input type="date" name="fechaNacimiento" value={formData.ninos[0].fechaNacimiento} onChange={handleNinoChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Grupo / Salón: </label>
          <select name="grupo" value={formData.ninos[0].grupo} onChange={handleNinoChange} style={{ width: '100%', padding: '8px', marginTop: '5px' }}>
            <option value="Párvulos">Párvulos (3-5 años)</option>
            <option value="Primarios">Primarios (6-9 años)</option>
            <option value="Junior">Junior (10-12 años)</option>
          </select>
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Alergias o Notas Médicas: </label>
          <textarea name="alergiasOAlimentos" value={formData.ninos[0].alergiasOAlimentos} onChange={handleNinoChange} placeholder="Ninguna, alergia al chocolate, etc." style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>

        <button type="submit" style={{ padding: '10px 20px', background: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer', width: '100%', fontSize: '16px', borderRadius: '4px' }}>
          Registrar Entrada
        </button>
      </form>
    </div>
  );
}

export default App;