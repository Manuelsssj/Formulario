const $ = (s) => document.querySelector(s);
function validacion(idCampo, nombreAmigable) {
  const valor = $(idCampo).value?.trim();
  if (valor == null || valor.length === 0) {
    alert(`El campo "${nombreAmigable}" no puede estar vacío.`);
    $(idCampo).focus();
    return false;
  }
  return true;
}
function validaNum(idCampo, nombreAmigable) {
  const valor = $(idCampo).value.trim();
  if (valor.length === 0 || isNaN(valor)) {
    alert(`El campo "${nombreAmigable}" tiene que ser numérico.`);
    $(idCampo).focus();
    return false;
  }
  return true;
}


function validaEmail(idCampo) {
  const valor = $(idCampo).value.trim();
  const re = /\w+([\-+.'']\w+)*@\w+([\-\.]\w+)*\.\w+([\-\.]\w+)*/;
  if (!re.test(valor)) {
    alert("El correo electrónico no es válido.");
    $(idCampo).focus();
    return false;
  }
  return true;
}
function validaCheck(idCampo) {
  const chk = $(idCampo);
  if (!chk.checked) {
    alert("Debe confirmar que la información es verdadera.");
    chk.focus();
    return false;
  }
  return true;
}
function validaFecha(idCampo) {
  const valor = $(idCampo).value;     
  if (!valor) {
    alert("La fecha de nacimiento es obligatoria.");
    $(idCampo).focus();
    return false;
  }
  const [ano, mes, dia] = valor.split("-").map(Number);
  const fecha = new Date(ano, mes - 1, dia);
  if (Number.isNaN(fecha.getTime()) || fecha.getFullYear() !== ano || (fecha.getMonth()+1) !== mes || fecha.getDate() !== dia) {
    alert("La fecha de nacimiento no es válida.");
    $(idCampo).focus();
    return false;
  }
  return true;
}
function validarCedulaEc(idCampo) {
  const ced = $(idCampo).value.trim();
  if (!/^\d{10}$/.test(ced)) {
    alert("La cédula debe tener 10 dígitos.");
    $(idCampo).focus();
    return false;
  }
  const prov = parseInt(ced.slice(0, 2), 10);
  const tercer = parseInt(ced[2], 10);
  if (prov < 1 || prov > 24 || tercer > 5) {
    alert("Cédula inválida (provincia o tipo).");
    $(idCampo).focus();
    return false;
  }
  let suma = 0;
  for (let i = 0; i < 9; i++) {
    let num = parseInt(ced[i], 10);
    if (i % 2 === 0) { num *= 2; if (num > 9) num -= 9; }
    suma += num;
  }
  const verificador = (10 - (suma % 10)) % 10;
  if (verificador !== parseInt(ced[9], 10)) {
    alert("Cédula inválida (dígito verificador).");
    $(idCampo).focus();
    return false;
  }
  return true;
}
function validarFormulario(form) {
  // 1) No vacíos
  if (!validacion("#nombres", "Nombres")) return false;
  if (!validacion("#apellidos", "Apellidos")) return false;
  if (!validacion("#direccion", "Dirección")) return false;
  if (!validacion("#ocupacion", "Ocupación / Profesión")) return false;
  if (!validacion("#ciudad", "Ciudad")) return false;
  if (!validacion("#genero", "Género")) return false;
  if (!validaNum("#cedula", "Cédula")) return false;
  if (!validaNum("#telefono", "Teléfono")) return false;
  if (!validaEmail("#email")) return false;
  if (!validaFecha("#nacimiento")) return false;
  if (!validaCheck("#terminos")) return false;
  const data = Object.fromEntries(new FormData(form).entries());
  $("#resultado").innerHTML =
    `<p class="ok">✔ Datos autenticados correctamente.</p>
     <p><strong>${data.nombres} ${data.apellidos}</strong><br>
     Cédula: ${data.cedula}<br>
     Email: ${data.email}<br>
     Teléfono: ${data.telefono}<br>
     Ciudad: ${data.ciudad}<br>
     Fecha de nacimiento: ${data.nacimiento}<br>
     Ocupación: ${data.ocupacion}<br>
     Género: ${data.genero}</p>`;
  return false;
}
$("#limpiar").addEventListener("click", () => {
  $("#form").reset();
  $("#resultado").innerHTML =
    '<p class="muted">Completa el formulario y presiona “Autenticar”.</p>';
});
