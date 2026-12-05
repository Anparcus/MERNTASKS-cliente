import React, { useContext } from 'react';
import { Route, Redirect } from 'react-router-dom';
import AuthContext from '../../context/autenticacion/authContext';

const RutaPrivada = ({ component: Component, ...props }) => {
    const { autenticado, cargando, usuario } = useContext(AuthContext);
    return <Route {...props} render={routeProps => {
        if (cargando) return <p role="status">Comprobando sesión...</p>;
        if (!autenticado || !usuario) return <Redirect to="/" />;
        return <Component {...routeProps} />;
    }} />;
};
export default RutaPrivada;
