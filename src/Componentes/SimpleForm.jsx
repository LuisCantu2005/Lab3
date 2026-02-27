import { useEffect, useRef, useState } from 'react';

const useFocus = () => {
  const ref = useRef(null);

  const setFocus = () => {
    if (ref.current) {
      ref.current.focus();
    }
  };

  return [ref, setFocus];
};

export const SimpleForm = () => {

  const [formState, setFormState] = useState({
    matricula: '',
    nombre: '',
    apellidos: '',
    edad: '',
    universidad: '',
    carrera: ''
  });

  const [submittedData, setSubmittedData] = useState(null);

  const { matricula, nombre, apellidos, edad, universidad, carrera } = formState;

  const [matriculaRef, setMatriculaFocus] = useFocus();

  const onInputChange = ({ target }) => {
    const { name, value } = target;

    setFormState({
      ...formState,
      [name]: value
    });
  };

  useEffect(() => {
    setMatriculaFocus();
    // Solo al montar; no volver a enfocar para no robar el cursor al escribir
  }, []);

  useEffect(() => {
    console.log('Formulario actualizado', formState);
  }, [formState]);

  const onSubmit = (event) => {
    event.preventDefault();
    setSubmittedData(formState);
  };

  return (
    <form onSubmit={onSubmit}>
      <h1>Formulario tipo Login</h1>
      <hr />

      <div className="form-row-horizontal">
        <input
          type="text"
          className="form-control form-control-inline"
          placeholder="Matricula"
          name="matricula"
          value={matricula}
          onChange={onInputChange}
          ref={matriculaRef}
          title="Matricula"
        />
        <input
          type="text"
          className="form-control form-control-inline"
          placeholder="Nombre"
          name="nombre"
          value={nombre}
          onChange={onInputChange}
          title="Nombre"
        />
        <input
          type="text"
          className="form-control form-control-inline"
          placeholder="Apellidos"
          name="apellidos"
          value={apellidos}
          onChange={onInputChange}
          title="Apellidos"
        />
        <input
          type="number"
          className="form-control form-control-inline"
          placeholder="Edad"
          name="edad"
          value={edad}
          onChange={onInputChange}
          title="Edad"
        />
        <input
          type="text"
          className="form-control form-control-inline"
          placeholder="Universidad"
          name="universidad"
          value={universidad}
          onChange={onInputChange}
          title="Universidad"
        />
        <input
          type="text"
          className="form-control form-control-inline"
          placeholder="Carrera"
          name="carrera"
          value={carrera}
          onChange={onInputChange}
          title="Carrera"
        />
        <button type="submit" className="btn btn-primary btn-inline">
          Enviar
        </button>
      </div>

      {submittedData && (
        <div className="mt-3">
          <p>Matricula: {submittedData.matricula}</p>
          <p>Nombre: {submittedData.nombre}</p>
          <p>Apellidos: {submittedData.apellidos}</p>
          <p>Edad: {submittedData.edad}</p>
          <p>Universidad: {submittedData.universidad}</p>
          <p>Carrera: {submittedData.carrera}</p>
        </div>
      )}
    </form>
  );
};