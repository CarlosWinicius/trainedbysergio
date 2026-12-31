const NUMERO = '558191319764';
const link = msg => `https://wa.me/${NUMERO}?text=${encodeURIComponent(msg)}`;
document.querySelectorAll('a[data-msg]').forEach(a => { a.href = link(a.dataset.msg); });

// Valores em reais: [3 meses, 6 meses]
const PRECOS = {
  'Essencial|individual|sem nutrição': [400, 720],
  'Essencial|individual|com nutrição': [850, 1500],
  'Essencial|em dupla|sem nutrição': [750, 1300],
  'Essencial|em dupla|com nutrição': [1600, 2850],
  'Premium|individual|sem nutrição': [550, 1000],
  'Premium|individual|com nutrição': [1000, 1800],
  'Premium|em dupla|sem nutrição': [1050, 1900],
  'Premium|em dupla|com nutrição': [1900, 3400]
};
const CAMPOS = [
  ['plano', 'Plano', ['Essencial', 'Essencial'], ['Premium', 'Premium']],
  ['quem', 'Quem treina', ['individual', 'Só eu'], ['em dupla', 'Em dupla']],
  ['nutri', 'Nutricionista', ['sem nutrição', 'Sem'], ['com nutrição', 'Com']],
  ['tempo', 'Duração', ['trimestral', '3 meses'], ['semestral', '6 meses']]
];

document.querySelectorAll('.monta').forEach(form => {
  form.innerHTML = CAMPOS.map(([nome, titulo, ...ops]) => `<fieldset><legend>${titulo}</legend>${ops.map(([v, t], i) =>
    `<label><input type="radio" name="${nome}" value="${v}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>`).join('') +
    `<output aria-live="polite"><strong class="valor forte"></strong><span class="resumo"></span><span class="sobra"></span></output>
     <a class="botao">Enviar plano no WhatsApp</a>`;
  const reais = n => n.toLocaleString('pt-BR');
  const atualizar = () => {
    const d = Object.fromEntries(new FormData(form));
    const [tri, sem] = PRECOS[`${d.plano}|${d.quem}|${d.nutri}`];
    const semestral = d.tempo === 'semestral';
    const total = reais(semestral ? sem : tri);
    const resumo = `${d.plano}, ${d.quem}, ${d.nutri}, ${d.tempo}`;
    form.querySelector('.valor').innerHTML = `<small>R$</small>${total}`;
    form.querySelector('.resumo').textContent = resumo;
    form.querySelector('.sobra').textContent = semestral ? `R$ ${reais(tri * 2 - sem)} a menos que dois trimestres` : '';
    form.querySelector('.botao').href = link(`Oi, Sérgio! Montei meu plano no site: ${resumo} (R$ ${total}). Meu objetivo é: `);
  };
  form.addEventListener('change', atualizar);
  atualizar();
});
