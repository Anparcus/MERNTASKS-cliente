import React, { useContext } from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Login from './components/auth/Login';
import NuevaCuenta from './components/auth/NuevaCuenta';
import Proyectos from './components/proyectos/Proyectos';
import ProyectoState from './context/proyectos/proyectoState';
import TareaState from './context/tareas/tareaState';
import AlertaState from './context/alertas/alertaState';
import AuthState from './context/autenticacion/authState';
import AuthContext from './context/autenticacion/authContext';
import RutaPrivada from './components/rutas/RutaPrivada';

function SessionProjects() {
  const { usuario } = useContext(AuthContext);
  return (
    <ProyectoState key={usuario?._id || usuario?.id || 'session'}>
      <TareaState><Proyectos /></TareaState>
    </ProyectoState>
  );
}
export default function App() {
  return (
    <AlertaState>
      <AuthState>
        <Router>
          <Switch>
            <Route exact path="/" component={Login} />
            <Route exact path="/nueva-cuenta" component={NuevaCuenta} />
            <RutaPrivada exact path="/proyectos" component={SessionProjects} />
          </Switch>
        </Router>
      </AuthState>
    </AlertaState>
  );
}
