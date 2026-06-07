export function verificarSesion(req, res, next) {
    if (req.session.token) {
        // El usuario tiene sesión activa, continuar
        next();
    } else {
        // No hay sesión, redirigir al login
        res.redirect("/");
    }
}