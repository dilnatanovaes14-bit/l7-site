window.SITE = {
  nome: "L7 Barbearia",
  frames: {
    total: 160,
    desktop: "assets/frames/desktop/f_{n}.webp",
    mobile: "assets/frames/mobile/f_{n}.webp"
  },
  assinaturas: {
    opcoes: {
      "base-corte": { valor: "", checkoutUrl: "" },
      "base-barba": { valor: "", checkoutUrl: "" },
      "base-combo": { valor: "", checkoutUrl: "" },
      "promessas-corte": { valor: "", checkoutUrl: "" },
      "promessas-barba": { valor: "", checkoutUrl: "" },
      "promessas-combo": { valor: "", checkoutUrl: "" },
      "craques-corte": { valor: "", checkoutUrl: "" },
      "craques-barba": { valor: "", checkoutUrl: "" },
      "craques-combo": { valor: "", checkoutUrl: "" },
      "lendas-corte": { valor: "", checkoutUrl: "" },
      "lendas-barba": { valor: "", checkoutUrl: "" },
      "lendas-combo": { valor: "", checkoutUrl: "" }
    },
    cancelamentoUrl: ""
  },
  agendamento: {
    // Preencha com o número internacional só com dígitos, por exemplo: 5511999998888.
    whatsappNumero: "557182728379",
    // Agenda no horário de Brasília; 0 = domingo, 1 = segunda, ... 6 = sábado.
    fusoHorario: "America/Sao_Paulo",
    intervaloMinutos: 30,
    horariosPorDia: {
      "0": { inicio: "08:30", fim: "12:30" },
      "1": { inicio: "09:00", fim: "18:00" },
      "2": { inicio: "09:00", fim: "19:30" },
      "3": { inicio: "09:00", fim: "19:30" },
      "4": { inicio: "09:00", fim: "19:30" },
      "5": { inicio: "08:30", fim: "20:00" },
      "6": { inicio: "08:30", fim: "20:00" }
    },
    // Opcional: horários específicos por serviço/combo, usando o nome exibido no site.
    horariosPorServico: {},
    // Adicione aqui a URL de checkout do Mercado Pago para cada serviço ou combo.
    assinaturaUrls: {
      "Corte simples": "https://mpago.la/1231GzJ",
      "Corte degradê": "https://mpago.la/2LHSuCE"
    }
  }
};
