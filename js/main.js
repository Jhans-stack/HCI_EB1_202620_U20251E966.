document.addEventListener("DOMContentLoaded", function () {
    var raiz = document.documentElement;

    function $(id) {
        return document.getElementById(id);
    }

    function mostrar(el) {
        if (el) { el.classList.remove("oculto"); }
    }

    function ocultar(el) {
        if (el) { el.classList.add("oculto"); }
    }

    var botonMenu = $("boton-menu");
    var navegacion = $("navegacion");

    if (botonMenu && navegacion) {
        botonMenu.addEventListener("click", function () {
            var abierto = navegacion.classList.toggle("abierto");
            botonMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
        });
    }

    var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab-segmento"));
    var navVistas = document.querySelectorAll(".nav-vista");
    var vistas = document.querySelectorAll(".vista-segmento");

    function activarSegmento(idVista, enfocar) {
        tabs.forEach(function (t) {
            var activa = t.getAttribute("data-vista") === idVista;
            t.classList.toggle("activo", activa);
            t.setAttribute("aria-selected", activa ? "true" : "false");
            t.setAttribute("tabindex", activa ? "0" : "-1");
            if (activa && enfocar) { t.focus(); }
        });

        navVistas.forEach(function (btn) {
            var activa = btn.getAttribute("data-ir") === idVista;
            btn.classList.toggle("activo", activa);
            if (activa) {
                btn.setAttribute("aria-current", "page");
            } else {
                btn.removeAttribute("aria-current");
            }
        });

        vistas.forEach(function (v) {
            v.classList.toggle("oculto", v.id !== idVista);
        });

        if (navegacion && navegacion.classList.contains("abierto")) {
            navegacion.classList.remove("abierto");
            if (botonMenu) { botonMenu.setAttribute("aria-expanded", "false"); }
        }
    }

    tabs.forEach(function (tab, i) {
        tab.addEventListener("click", function () {
            activarSegmento(tab.getAttribute("data-vista"), false);
        });
        tab.addEventListener("keydown", function (e) {
            var destino = null;
            if (e.key === "ArrowRight") { destino = tabs[(i + 1) % tabs.length]; }
            if (e.key === "ArrowLeft") { destino = tabs[(i - 1 + tabs.length) % tabs.length]; }
            if (destino) {
                e.preventDefault();
                activarSegmento(destino.getAttribute("data-vista"), true);
            }
        });
    });

    navVistas.forEach(function (btn) {
        btn.addEventListener("click", function () {
            activarSegmento(btn.getAttribute("data-ir"), false);
            var seccion = $("segmentos");
            if (seccion) { seccion.scrollIntoView({ behavior: "smooth" }); }
        });
    });

    var formTareaMovil = $("form-tarea-movil");
    var listaTareasMovil = $("lista-tareas-movil");
    var textoAlertaMovil = $("texto-alerta-movil");
    var contadorTareasMovil = $("contador-tareas-movil");

    function actualizarContadorTareas() {
        var pendientes = listaTareasMovil.querySelectorAll('.item-tarea[data-estado="Pendiente"]').length;
        contadorTareasMovil.textContent = pendientes + (pendientes === 1 ? " tarea activa" : " tareas activas");
    }

    function enlazarBotonesTarea(contenedorItem) {
        contenedorItem.querySelectorAll(".btn-marcar-tarea").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var accion = btn.getAttribute("data-accion");
                var chip = contenedorItem.querySelector(".chip-estado");
                var titulo = contenedorItem.querySelector("strong").textContent;
                contenedorItem.setAttribute("data-estado", accion);

                if (accion === "Completada") {
                    chip.className = "chip-estado chip-cumple";
                    chip.textContent = "✓ Completada";
                    textoAlertaMovil.textContent = "✓ Alerta enviada al grupo: Tarea «" + titulo + "» marcada como COMPLETADA.";
                } else {
                    chip.className = "chip-estado chip-falta";
                    chip.textContent = "✗ Sin cumplir";
                    textoAlertaMovil.textContent = "! Alerta enviada al coordinador: Tarea «" + titulo + "» marcada SIN CUMPLIR para reprogramación.";
                }
                actualizarContadorTareas();
            });
        });
    }

    document.querySelectorAll("#lista-tareas-movil .item-tarea").forEach(enlazarBotonesTarea);

    if (formTareaMovil) {
        formTareaMovil.addEventListener("submit", function (e) {
            e.preventDefault();
            var inputNombre = $("input-nombre-tarea");
            var selectTiempo = $("select-tiempo-tarea");
            var errorTarea = $("error-tarea-movil");
            var nombre = inputNombre.value.trim();

            if (!nombre) {
                mostrar(errorTarea);
                inputNombre.focus();
                return;
            }
            ocultar(errorTarea);

            var li = document.createElement("li");
            li.className = "item-tarea";
            li.setAttribute("data-estado", "Pendiente");
            li.innerHTML =
                '<div class="item-cabecera">' +
                '<strong>' + nombre + ' (' + selectTiempo.value + ')</strong>' +
                '<span class="chip-estado chip-pendiente">Pendiente</span>' +
                '</div>' +
                '<div class="tarjeta-acciones">' +
                '<button type="button" class="btn-naranja btn-marcar-tarea" data-accion="Completada">Marcar completada</button>' +
                '<button type="button" class="btn-borde btn-marcar-tarea" data-accion="Sin cumplir">Sin cumplir</button>' +
                '</div>';

            listaTareasMovil.prepend(li);
            enlazarBotonesTarea(li);
            actualizarContadorTareas();
            textoAlertaMovil.textContent = "✓ Tarea registrada y alerta enviada: «" + nombre + "» (" + selectTiempo.value + ").";
            inputNombre.value = "";
        });
    }

    var btnTextoGrande = $("btn-texto-grande");
    var btnAltoContraste = $("btn-alto-contraste");

    if (btnTextoGrande) {
        btnTextoGrande.addEventListener("click", function () {
            var activo = raiz.classList.toggle("texto-grande");
            btnTextoGrande.setAttribute("aria-pressed", activo ? "true" : "false");
        });
    }

    if (btnAltoContraste) {
        btnAltoContraste.addEventListener("click", function () {
            var activo = raiz.classList.toggle("alto-contraste");
            btnAltoContraste.setAttribute("aria-pressed", activo ? "true" : "false");
        });
    }

    var guiasCultivo = {
        tomate: {
            titulo: "Tomate cherry · Cuidados iniciales",
            items: [
                "<strong>Riego:</strong> 3 veces por semana directo a la raíz, sin mojar las hojas.",
                "<strong>Luz solar:</strong> Mínimo 6 horas de sol directo al día.",
                "<strong>Señal de alerta:</strong> Hojas inferiores amarillas indican exceso de agua."
            ]
        },
        lechuga: {
            titulo: "Lechuga crespa · Cuidados iniciales",
            items: [
                "<strong>Riego:</strong> Suave y frecuente (cada 2 días) para mantener la tierra húmeda.",
                "<strong>Luz solar:</strong> Semisombra o sol suave de la mañana (3 a 4 horas).",
                "<strong>Señal de alerta:</strong> Hojas caídas indican falta de humedad en el sustrato."
            ]
        },
        albahaca: {
            titulo: "Albahaca aromática · Cuidados iniciales",
            items: [
                "<strong>Riego:</strong> Interdiario en la base del tallo, evitando encharcar.",
                "<strong>Poda:</strong> Cortar las puntas superiores cada 2 semanas para que crezca frondosa.",
                "<strong>Señal de alerta:</strong> Si aparecen flores blancas, córtalas para conservar el sabor."
            ]
        }
    };

    var selectCultivoGuia = $("select-cultivo-guia");
    var contenidoGuia = $("contenido-guia-cultivo");
    if (selectCultivoGuia && contenidoGuia) {
        selectCultivoGuia.addEventListener("change", function () {
            var data = guiasCultivo[selectCultivoGuia.value];
            if (data) {
                contenidoGuia.innerHTML =
                    "<h4>" + data.titulo + "</h4><ul><li>" + data.items.join("</li><li>") + "</li></ul>";
            }
        });
    }

    var btnGlosario = $("btn-glosario-cultivo");
    var cajaGlosario = $("caja-glosario-cultivo");
    if (btnGlosario && cajaGlosario) {
        btnGlosario.addEventListener("click", function () {
            var oculto = cajaGlosario.classList.toggle("oculto");
            btnGlosario.setAttribute("aria-expanded", oculto ? "false" : "true");
        });
    }

    var formForo = $("form-foro");
    var listaForo = $("lista-foro");
    if (formForo && listaForo) {
        formForo.addEventListener("submit", function (e) {
            e.preventDefault();
            var autor = $("input-autor-foro").value.trim();
            var pregunta = $("input-pregunta-foro").value.trim();
            var errorForo = $("error-foro");

            if (!autor || !pregunta) {
                mostrar(errorForo);
                return;
            }
            ocultar(errorForo);

            var div = document.createElement("div");
            div.className = "item-foro";
            div.innerHTML =
                "<strong>Pregunta de " + autor + ":</strong> " + pregunta +
                '<p class="respuesta-foro"><strong>Estado:</strong> Publicada en el foro vecinal · Esperando respuesta de un vecino con experiencia.</p>';
            listaForo.prepend(div);
            $("input-pregunta-foro").value = "";
        });
    }

    var formAnotaciones = $("form-anotaciones");
    var listaAnotaciones = $("lista-anotaciones");
    var feedbackAnotacion = $("feedback-anotacion");
    if (formAnotaciones && listaAnotaciones) {
        formAnotaciones.addEventListener("submit", function (e) {
            e.preventDefault();
            var parcela = $("input-parcela-nota").value.trim();
            var actividad = $("select-actividad-nota").value;
            var obs = $("textarea-observacion").value.trim();
            var errorAnotacion = $("error-anotacion");

            if (!parcela || !obs) {
                mostrar(errorAnotacion);
                return;
            }
            ocultar(errorAnotacion);

            var li = document.createElement("li");
            li.className = "item-nota";
            li.innerHTML = "<strong>" + parcela + " (" + actividad + "):</strong> " + obs;
            listaAnotaciones.prepend(li);

            feedbackAnotacion.textContent = "✓ Anotación guardada en la bitácora de " + parcela + ".";
            mostrar(feedbackAnotacion);
            $("textarea-observacion").value = "";
        });
    }

    var formParticipante = $("form-participante");
    var tablaParticipantesBody = $("tabla-participantes-body");
    if (formParticipante && tablaParticipantesBody) {
        formParticipante.addEventListener("submit", function (e) {
            e.preventDefault();
            var nombre = $("input-nombre-participante").value.trim();
            var perfil = $("select-perfil-participante").value;
            var errorPart = $("error-participante");

            if (!nombre) {
                mostrar(errorPart);
                return;
            }
            ocultar(errorPart);

            var tr = document.createElement("tr");
            tr.innerHTML =
                "<td>" + nombre + "</td>" +
                "<td>" + perfil + "</td>" +
                '<td><span class="chip-estado chip-cumple">✓ Activo</span></td>';
            tablaParticipantesBody.prepend(tr);
            $("input-nombre-participante").value = "";
        });
    }

    var formHerramienta = $("form-herramienta");
    var tablaHerramientasBody = $("tabla-herramientas-body");
    var listaAuditoriaSecurity = $("lista-auditoria-security");

    function registrarAuditoria(texto) {
        if (!listaAuditoriaSecurity) { return; }
        var li = document.createElement("li");
        li.innerHTML = "<strong>Registro actual:</strong> " + texto;
        listaAuditoriaSecurity.prepend(li);
    }

    function enlazarDevolucion(fila) {
        var btn = fila.querySelector(".btn-devolver-tool");
        if (!btn) { return; }
        btn.addEventListener("click", function () {
            var nombreHerramienta = fila.getAttribute("data-tool");
            var celdas = fila.querySelectorAll("td");
            celdas[1].innerHTML = '<span class="chip-estado chip-cumple">✓ Disponible</span>';
            celdas[2].textContent = "—";
            celdas[3].innerHTML = '<span class="texto-apoyo">Lista para uso</span>';
            registrarAuditoria("Devolución confirmada de " + nombreHerramienta + ".");
        });
    }

    document.querySelectorAll("#tabla-herramientas-body tr").forEach(enlazarDevolucion);

    if (formHerramienta && tablaHerramientasBody) {
        formHerramienta.addEventListener("submit", function (e) {
            e.preventDefault();
            var herramienta = $("select-herramienta").value;
            var usuario = $("input-usuario-herramienta").value.trim();
            var errorHerr = $("error-herramienta");

            if (!usuario) {
                mostrar(errorHerr);
                return;
            }
            ocultar(errorHerr);

            var fila = tablaHerramientasBody.querySelector('tr[data-tool="' + herramienta + '"]');
            if (fila) {
                var celdas = fila.querySelectorAll("td");
                celdas[1].innerHTML = '<span class="chip-estado chip-pendiente">En uso</span>';
                celdas[2].textContent = usuario;
                celdas[3].innerHTML = '<button type="button" class="btn-borde btn-devolver-tool">Marcar devuelta</button>';
                enlazarDevolucion(fila);
                registrarAuditoria(usuario + " retiró " + herramienta + ".");
            }
            $("input-usuario-herramienta").value = "";
        });
    }

    var selectRolActivo = $("select-rol-activo");
    var panelSecurityContenido = $("panel-security-contenido");
    var alertaBloqueoSecurity = $("alerta-bloqueo-security");
    var badgeSecurity = $("badge-security");

    if (selectRolActivo) {
        selectRolActivo.addEventListener("change", function () {
            var esCoordinador = selectRolActivo.value === "coordinador";
            if (esCoordinador) {
                mostrar(panelSecurityContenido);
                ocultar(alertaBloqueoSecurity);
                badgeSecurity.className = "chip-estado chip-cumple";
                badgeSecurity.textContent = "✓ Rol verificado";
            } else {
                ocultar(panelSecurityContenido);
                mostrar(alertaBloqueoSecurity);
                badgeSecurity.className = "chip-estado chip-falta";
                badgeSecurity.textContent = "✗ Acceso restringido";
            }
        });
    }

    var btnValidarSecurity = $("btn-validar-security");
    var feedbackSecurity = $("feedback-security");
    if (btnValidarSecurity && feedbackSecurity) {
        btnValidarSecurity.addEventListener("click", function () {
            var pin = $("input-pin-security").value.trim();
            if (pin.length < 4) {
                feedbackSecurity.className = "chip-estado chip-falta separado";
                feedbackSecurity.textContent = "✗ Ingresa un PIN válido de al menos 4 dígitos.";
                mostrar(feedbackSecurity);
                return;
            }
            feedbackSecurity.className = "chip-estado chip-cumple separado";
            feedbackSecurity.textContent = "✓ Cierre seguro de casillero registrado por el Coordinador.";
            mostrar(feedbackSecurity);
            registrarAuditoria("Coordinador validó cierre de seguridad con PIN.");
            $("input-pin-security").value = "";
        });
    }
});
