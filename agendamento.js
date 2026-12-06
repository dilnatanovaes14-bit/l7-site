(() => {
  const cfg = (window.SITE && window.SITE.agendamento) || {};
  const params = new URLSearchParams(location.search);
  const item = (params.get("item") || "").trim();
  const titulo = document.querySelector("#servico-titulo");
  const form = document.querySelector("#form-agendamento");
  const abrir = document.querySelector("#abrir-agenda");
  const fechar = document.querySelector("#fechar-agenda");
  const dataSelect = document.querySelector("#data-agenda");
  const horaSelect = document.querySelector("#horario-agenda");
  const status = document.querySelector("#agenda-status");
  const submit = document.querySelector("#enviar-agendamento");
  const assinatura = document.querySelector("#link-assinatura");
  const fuso = cfg.fusoHorario || "America/Sao_Paulo";
  const agora = new Date();
  const partesHoje = new Intl.DateTimeFormat("en-CA", {
    timeZone: fuso, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(agora).reduce((obj, parte) => (obj[parte.type] = parte.value, obj), {});
  const hojeISO = `${partesHoje.year}-${partesHoje.month}-${partesHoje.day}`;
  const horaAgora = new Intl.DateTimeFormat("en-GB", {
    timeZone: fuso, hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).format(agora);

  document.querySelectorAll("[data-ano]").forEach((el) => { el.textContent = new Date().getFullYear(); });
  titulo.textContent = item || "Escolha um serviço ou combo";

  const checkoutUrl = String((cfg.assinaturaUrls || {})[item] || "").trim();
  try {
    if (new URL(checkoutUrl).protocol === "https:") {
      assinatura.href = checkoutUrl;
      assinatura.target = "_blank";
      assinatura.rel = "noopener noreferrer";
      assinatura.removeAttribute("aria-disabled");
      assinatura.removeAttribute("tabindex");
      assinatura.classList.remove("indisponivel");
    }
  } catch (_) {}

  const localKey = "l7-pedidos-agendamento-v1";
  const lerPedidos = () => {
    try { return JSON.parse(localStorage.getItem(localKey) || "[]"); }
    catch (_) { return []; }
  };
  const salvarPedidos = (pedidos) => {
    try { localStorage.setItem(localKey, JSON.stringify(pedidos)); return true; }
    catch (_) { return false; }
  };
  const digitos = (s) => s.replace(/\D/g, "");
  const inicioDaSemana = (iso) => {
    const d = new Date(`${iso}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
    return d.toISOString().slice(0, 10);
  };
  const labelData = (d) => new Intl.DateTimeFormat("pt-BR", {
    weekday: "long", day: "2-digit", month: "long", timeZone: "UTC"
  }).format(d);
  const horariosDaRegra = (regra) => {
    if (Array.isArray(regra)) return regra;
    if (!regra || !regra.inicio || !regra.fim) return [];
    const [inicioH, inicioM] = regra.inicio.split(":").map(Number);
    const [fimH, fimM] = regra.fim.split(":").map(Number);
    const inicio = inicioH * 60 + inicioM;
    const fim = fimH * 60 + fimM;
    const intervalo = Math.max(1, Number(cfg.intervaloMinutos) || 30);
    const lista = [];
    for (let minutos = inicio; minutos < fim; minutos += intervalo) {
      lista.push(`${String(Math.floor(minutos / 60)).padStart(2, "0")}:${String(minutos % 60).padStart(2, "0")}`);
    }
    return lista;
  };
  const dias = cfg.horariosPorDia || {};
  const porServico = (cfg.horariosPorServico || {})[item] || {};
  const datasComAgenda = [];
  for (let i = 0; i <= 45; i++) {
    const d = new Date(`${hojeISO}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const weekday = String(d.getUTCDay());
    let slots = horariosDaRegra(porServico[iso] || porServico[weekday] || dias[iso] || dias[weekday]);
    if (iso === hojeISO) slots = slots.filter((hora) => hora > horaAgora);
    if (slots.length) datasComAgenda.push({ date: d, iso, slots });
  }

  if (datasComAgenda.length) {
    dataSelect.innerHTML = '<option value="">Selecione a data</option>';
    datasComAgenda.forEach(({ date, iso }) => {
      const option = document.createElement("option");
      option.value = iso;
      option.textContent = labelData(date);
      dataSelect.append(option);
    });
    dataSelect.disabled = false;
    status.textContent = "Escolha uma data para consultar os horários cadastrados.";
  } else {
    dataSelect.innerHTML = '<option value="">Agenda ainda não configurada</option>';
    status.textContent = "A L7 ainda precisa configurar os dias e horários de atendimento para liberar os pedidos.";
  }

  const telefone = document.querySelector("#telefone-cliente");
  const atualizarHorarios = () => {
    horaSelect.innerHTML = '<option value="">Selecione o horário</option>';
    horaSelect.disabled = true;
    submit.disabled = true;
    const escolhido = datasComAgenda.find((d) => d.iso === dataSelect.value);
    if (!escolhido) return;
    const ocupados = lerPedidos().filter((p) => p.data === escolhido.iso).map((p) => p.horario);
    const livres = escolhido.slots.filter((hora) => !ocupados.includes(hora));
    livres.forEach((hora) => {
      const option = document.createElement("option");
      option.value = hora;
      option.textContent = hora;
      horaSelect.append(option);
    });
    horaSelect.disabled = livres.length === 0;
    status.textContent = livres.length ? "Os horários listados estão cadastrados como disponíveis. A confirmação final é feita pela equipe." : "Não há horários livres cadastrados para esta data. Escolha outro dia.";
  };

  dataSelect.addEventListener("change", atualizarHorarios);
  horaSelect.addEventListener("change", () => { submit.disabled = !horaSelect.value; });
  abrir.addEventListener("click", () => {
    form.hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    document.querySelector("#nome-cliente").focus({ preventScroll: true });
  });
  fechar.addEventListener("click", () => { form.hidden = true; abrir.focus(); });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nome = document.querySelector("#nome-cliente").value.trim().replace(/\s+/g, " ");
    const fone = digitos(telefone.value);
    const data = dataSelect.value;
    const horario = horaSelect.value;
    if (nome.split(/\s+/).length < 2 || fone.length < 10 || !data || !horario || !item) {
      status.textContent = "Informe seu nome e sobrenome, telefone, serviço, data e horário.";
      return;
    }

    const semana = inicioDaSemana(data);
    const pedidos = lerPedidos();
    if (pedidos.some((p) => p.telefone === fone && p.semana === semana)) {
      status.textContent = "Este telefone já tem um pedido de agendamento registrado nesta semana.";
      return;
    }
    if (pedidos.some((p) => p.data === data && p.horario === horario)) {
      status.textContent = "Este horário acabou de ser solicitado. Escolha outro horário.";
      atualizarHorarios();
      return;
    }

    const numero = digitos(String(cfg.whatsappNumero || ""));
    if (!numero) {
      status.textContent = "O WhatsApp da barbearia ainda não foi configurado. Entre em contato com a L7 para concluir o pedido.";
      return;
    }
    const registro = { telefone: fone, semana, data, horario, item, nome, criado: new Date().toISOString() };
    if (!salvarPedidos([...pedidos, registro])) {
      status.textContent = "Não foi possível guardar este pedido neste aparelho. Tente novamente ou fale com a L7.";
      return;
    }
    const dataFormatada = new Intl.DateTimeFormat("pt-BR", {
      dateStyle: "full", timeZone: "UTC"
    }).format(new Date(`${data}T12:00:00Z`));
    const mensagem = `Olá, L7 Barbearia! Quero solicitar um agendamento.\nNome: ${nome}\nTelefone: ${telefone.value.trim()}\nServiço ou combo: ${item}\nData: ${dataFormatada}\nHorário: ${horario} (horário de Brasília)`;
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    submit.disabled = true;
    status.textContent = "Mensagem pronta no WhatsApp. Toque em enviar; o horário será confirmado pela equipe.";
  });
})();
