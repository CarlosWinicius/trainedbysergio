const NUMERO = '558191319764';
const link = msg => `https://wa.me/${NUMERO}?text=${encodeURIComponent(msg)}`;
document.querySelectorAll('a[data-msg]').forEach(a => { a.href = link(a.dataset.msg); });

// Valores em reais. null = não existe nessa duração.
const TEMPOS = ['mensal', 'trimestral', 'semestral', 'anual'];
const MESES = [1, 3, 6, 12];
const PRECOS = {
  'Treino|individual': [150, 400, 720, 1320],
  'Treino|em dupla': [null, 750, 1300, 2400],
  'Treino + dieta|individual': [300, 850, 1500, 2700],
  'Treino + dieta|em dupla': [600, 1600, 2850, 5100]
};
const CAMPOS = [
  ['plano', 'Plano', ['Treino', 'Treino'], ['Treino + dieta', 'Treino + dieta']],
  ['quem', 'Quem treina', ['individual', 'Só eu'], ['em dupla', 'Em dupla']],
  ['tempo', 'Duração', ['mensal', '1 mês'], ['trimestral', '3 meses'], ['semestral', '6 meses'], ['anual', '12 meses']]
];

document.querySelectorAll('.monta').forEach(form => {
  form.innerHTML = CAMPOS.map(([nome, titulo, ...ops]) => `<fieldset class="${nome}"><legend>${titulo}</legend>${ops.map(([v, t], i) =>
    `<label><input type="radio" name="${nome}" value="${v}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>`).join('') +
    `<output aria-live="polite"><strong class="valor forte"></strong><span class="resumo"></span><span class="sobra"></span></output>
     <a class="botao">Enviar plano no WhatsApp</a>`;
  const reais = n => n.toLocaleString('pt-BR');
  const atualizar = () => {
    const mensal = form.querySelector('[value=mensal]');
    const escolha = () => Object.fromEntries(new FormData(form));
    let d = escolha();
    const precos = PRECOS[`${d.plano}|${d.quem}`];
    mensal.disabled = precos[0] === null;
    if (mensal.disabled && mensal.checked) form.querySelector('[value=trimestral]').checked = true;
    d = escolha();
    const t = TEMPOS.indexOf(d.tempo);
    const total = precos[t];
    const base = precos[0] === null ? 1 : 0;
    const economia = precos[base] * MESES[t] / MESES[base] - total;
    const resumo = `${d.plano}, ${d.quem}, ${d.tempo}`;
    form.querySelector('.valor').innerHTML = `<small>R$</small>${reais(total)}`;
    form.querySelector('.resumo').textContent = resumo;
    form.querySelector('.sobra').textContent = economia > 0
      ? `R$ ${reais(economia)} a menos que ${base ? `${MESES[t] / 3} trimestres` : `${MESES[t]} meses avulsos`}`
      : mensal.disabled ? 'Só treino em dupla começa em 3 meses' : '';
    form.querySelector('.botao').href = link(`Oi, Sérgio! Montei meu plano no site: ${resumo} (R$ ${reais(total)}). Meu objetivo é: `);
  };
  form.addEventListener('change', atualizar);
  atualizar();
});
