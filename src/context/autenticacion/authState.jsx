import React, { useEffect, useRef, useState } from 'react';
import AuthContext from './authContext';
import clienteAxios from '../../config/axios';
import tokenAuth from '../../config/token';

const empty = { token: null, autenticado: false, usuario: null, mensaje: null, cargando: false };
const safeError = error => {
    const data = error?.response?.data;
    const msg = typeof data?.msg === 'string' ? data.msg :
        (Array.isArray(data?.errores) && typeof data.errores[0]?.msg === 'string'
            ? data.errores[0].msg : 'No se pudo completar la solicitud.');
    return {msg, categoria: 'alerta-error'};
};

const AuthState = ({ children }) => {
    const [state, setState] = useState({...empty, cargando: true});
    const attempt = useRef(0);

    const reset = (mensaje = null) => {
        attempt.current++;
        tokenAuth(null);
        localStorage.removeItem('token');
        setState({...empty, mensaje});
    };
    const establish = async (token, current) => {
        if (typeof token !== 'string' || !token) throw new Error('Sesión no válida');
        tokenAuth(token);
        const respuesta = await clienteAxios.get('/api/auth');
        if (current !== attempt.current) return;
        const usuario = respuesta.data?.usuario;
        if (!usuario || !(usuario._id || usuario.id)) throw new Error('Usuario no válido');
        localStorage.setItem('token', token);
        setState({token, autenticado:true, usuario, mensaje:null, cargando:false});
    };
    const usuarioAutenticado = async () => {
        const current = ++attempt.current;
        const token = localStorage.getItem('token');
        if (!token) { reset(); return; }
        try { await establish(token, current); }
        catch (error) { if (current === attempt.current) reset(); }
    };
    useEffect(() => {
        usuarioAutenticado();
        return () => { attempt.current++; tokenAuth(null); };
    }, []);
    const authenticate = async (route, datos) => {
        const current = ++attempt.current;
        tokenAuth(null);
        localStorage.removeItem('token');
        setState({...empty, cargando:true});
        try {
            const respuesta = await clienteAxios.post(route, datos);
            if (current !== attempt.current) return;
            await establish(respuesta.data?.token, current);
        } catch (error) {
            if (current === attempt.current) reset(safeError(error));
        }
    };
    return <AuthContext.Provider value={{
        ...state,
        registrarUsuario: datos => authenticate('/api/usuarios', datos),
        iniciarSesion: datos => authenticate('/api/auth', datos),
        usuarioAutenticado,
        cerrarSesion: () => reset()
    }}>{children}</AuthContext.Provider>;
};
export default AuthState;
