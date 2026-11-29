import { consultarCep } from './api.js';
const $ = (id) => document.getElementById(id);
const form = $('form'), cep = $('cep'), submit = $('submit'), status = $('status'), error = $('error'), result = $('result'), fields = $('fields');
const labels = {cep:'CEP',logradouro:'Logradouro',bairro:'Bairro',localidade:'Cidade',uf:'Estado (UF)',complemento:'Complemento',ddd:'DDD',ibge:'Código IBGE'};
cep.addEventListener('input', () => { const n = cep.value.replace(/\D/g,'').slice(0,8); cep.value = n.length > 5 ? `${n.slice(0,5)}-${n.slice(5)}` : n; });
const showError = (message) => { error.textContent = message; error.hidden = false; };
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  error.hidden = true; result.hidden = true; status.textContent = '';
  const value = cep.value.replace(/\D/g,'');
  if (!/^\d{8}$/.test(value)) { showError('Informe um CEP com 8 números.'); cep.focus(); return; }
  submit.disabled = true; status.textContent = 'Consultando CEP…'; form.setAttribute('aria-busy','true');
  try {
    const data = await consultarCep(value);
    fields.replaceChildren();
    Object.entries(labels).forEach(([key,label]) => {
      const div = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = label; dd.textContent = data[key] || 'Não informado'; div.append(dt,dd); fields.append(div);
    });
    result.hidden = false; status.textContent = 'Consulta concluída.';
  } catch (err) { status.textContent = ''; showError(err.message || 'Erro inesperado.'); }
  finally { submit.disabled = false; form.removeAttribute('aria-busy'); }
});
$('clear').addEventListener('click', () => { form.reset(); result.hidden = true; error.hidden = true; status.textContent = ''; cep.focus(); });
