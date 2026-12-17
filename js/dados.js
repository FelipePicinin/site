/* ============================================================
   DADOS DO SITE — gerado pelo app de controle do grupo (aba Site).
   Pode editar à mão também: o app avisa antes de publicar por cima.
   ============================================================ */

const PACE_ZERO = {
  /* Ponto de partida usado para calcular a distância até cada corrida */
  base: {
    nome: "Santa Cruz do Rio Pardo",
    lat: -22.8986,
    lon: -49.6325
  },

  /* Contatos do grupo (WhatsApp: 55 + DDD + número) */
  contato: {
    instagram: "pacezerosantacruz",
    whatsapp: "5514991889998",
    email: "pacezerosantacruz@gmail.com",
    strava: "https://www.strava.com/clubs/2081699"
  },

  /* Contador de visitas (código do goatcounter.com). Vazio = desligado */
  goatcounter: "felipepicinin",

  /* "Provas disputadas" e "Km corridos juntos" somam sozinhos as corridas que passaram depois desta data */
  contarDesde: "2026-10-29",

  /* Números do grupo. auto: "provas" ou "km" = sobem sozinhos com as corridas */
  numeros: [
    {
      valor: "06/2026",
      rotulo: "Fundação"
    },
    {
      valor: "200+",
      rotulo: "Atletas"
    },
    {
      valor: "20",
      rotulo: "Provas disputadas",
      auto: "provas"
    },
    {
      valor: "3.200",
      rotulo: "Km corridos juntos",
      auto: "km"
    }
  ],

  /* Corridas: data AAAA-MM-DD, hora HH:MM. atletas = quantos do grupo correram (número, ou { "7 km": 8, "21 km": 3 }).
     Não apague as que já passaram: elas somam nos números */
  corridas: [
    {
      nome: "Corrida de Irapé",
      data: "2026-10-24",
      hora: "17:00",
      cidade: "Irapé, Chavantes - SP",
      distancias: [
        "5 km"
      ],
      link: "https://tvcomrunning.com.br/1-corrida-de-irape-117-anos-distrito-de-chavantes-sp",
      imagem: "assets/galeria/Corridas/Irape.jpg"
    },
    {
      nome: "Meia Maratona de Barra Bonita",
      data: "2026-11-01",
      hora: "06:00",
      cidade: "Barra Bonita - SP",
      distancias: [
        "7 km",
        "21 km"
      ],
      link: "https://inscricoes.corridaeaventura.com.br/event/corrida-pedestre/1168-meia-maratona-solidaria-barra-bonita-2026",
      imagem: "assets/galeria/Corridas/barra.jpg"
    },
    {
      nome: "Unesp de Ourinhos",
      data: "2026-11-08",
      hora: "07:30",
      cidade: "Ourinhos - SP",
      distancias: [
        "5 km"
      ],
      link: "https://tvcomrunning.com.br/7-circuito-de-corrida-e-caminhada-unesp-ourinhos",
      imagem: "assets/galeria/Corridas/unesp.jpg"
    },
    {
      nome: "Flash Back Night Run",
      data: "2026-11-14",
      hora: "19:00",
      cidade: "Assis - SP",
      distancias: [
        "5 km"
      ],
      link: "https://tvcomrunning.com.br/flash-back-night-run-assis-sp",
      imagem: "assets/galeria/Corridas/assis.jpg"
    },
    {
      nome: "Aniversário de Ourinhos",
      data: "2026-12-13",
      hora: "08:00",
      cidade: "Ourinhos - SP",
      distancias: [
        "6 km"
      ],
      link: "https://streetracebrasil.com.br/vi-corrida-em-comemoracao-ao-aniversario-de-ourinhos",
      imagem: "assets/galeria/Corridas/our.jpg"
    },
    {
      nome: "Bora Corrida 4ª Etapa",
      data: "2026-12-20",
      hora: "07:30",
      cidade: "Assis - SP",
      distancias: [
        "5 km"
      ],
      link: "https://streetracebrasil.com.br/desafio-2026-bora-corrida-4-etapa-conquista",
      imagem: "assets/galeria/Corridas/bc4.jpg"
    },
    {
      nome: "Corrida de São Pedro do Turvo",
      data: "2027-01-10",
      hora: "08:00",
      cidade: "São Pedro do Turvo - SP",
      distancias: [
        "5 km"
      ],
      link: "https://streetracebrasil.com.br/2-sao-pedro-fest-run",
      imagem: "assets/galeria/Corridas/spt.jpg"
    },
    {
      nome: "Supermercado São Sebastião",
      data: "2027-01-31",
      hora: "07:30",
      cidade: "Santa Cruz do Rio Pardo - SP",
      distancias: [
        "5 km",
        "Caminhada"
      ],
      imagem: "assets/galeria/Corridas/sss.jpg",
      link: "https://docs.google.com/forms/d/e/1FAIpQLSfPtgWfHKFY1UrTvsERgXEb534bbW4oDYXOobDoSP91UsEwjw/viewform"
    },
    {
      nome: "10 Corrida da Floresta",
      data: "2027-01-24",
      hora: "07:30",
      cidade: "Assis",
      distancias: [
        "7KM"
      ],
      link: "https://tvcomrunning.com.br/10-corrida-da-floresta-assis-sp-7k-em-2027",
      imagem: "assets/galeria/Corridas/10-corrida-da-floresta-mxrgl6cu0.jpg"
    }
  ],

  /* Eventos do grupo: datas futuras aparecem nos próximos eventos; depois da data vão para "Eventos realizados" */
  eventos: [
    {
      nome: "Treinão Outubro Rosa",
      data: "2026-10-04",
      hora: "06:30",
      local: "Lago Municipal",
      descricao: "Todo mundo de rosa em apoio à campanha de prevenção ao câncer de mama.",
      emoji: "🎀",
      fotos: [
        "assets/galeria/eventos/or.jpg"
      ]
    },
    {
      nome: "Treino de Halloween",
      data: "2026-10-30",
      hora: "20:00",
      local: "Bairro Estação — Santa Cruz do Rio Pardo",
      descricao: "Todo mundo fantasiado! Treino leve, fotos e premiação para a melhor fantasia.",
      emoji: "🎃",
      destaque: true
    }
  ],

  /* Galeria de fotos */
  galeria: [
    {
      nome: "Corrida Espírito Santo do Turvo",
      data: "2026-10",
      fotos: [
        "assets/galeria/espirito-santo-do-turvo/1.jpg"
      ]
    },
    {
      nome: "Corrida Avenida Assis",
      data: "2026-10-19",
      fotos: [
        "assets/galeria/avenida-assis/1.jpg",
        "assets/galeria/avenida-assis/2.jpg",
        "assets/galeria/avenida-assis/3.jpg"
      ]
    },
    {
      nome: "Corrida Frutap",
      data: "2026-10-13",
      fotos: [
        "assets/galeria/frutap/1.jpg",
        "assets/galeria/frutap/2.jpg"
      ]
    },
    {
      nome: "Corrida Irape",
      data: "2026-10-24",
      fotos: [
        "assets/galeria/Irape/1.jpg",
        "assets/galeria/Irape/2.jpg",
        "assets/galeria/Irape/3.jpg",
        "assets/galeria/Irape/4.jpg",
        "assets/galeria/Irape/5.jpg"
      ]
    },
    {
      nome: "Meia Maratona de Barra Bonita",
      data: "2026-11-01",
      fotos: [
        "assets/galeria/meia-maratona-de-barra-bonita/meia-maratona-de-barra-bonita-mxrngl4q0.jpg",
        "assets/galeria/meia-maratona-de-barra-bonita/meia-maratona-de-barra-bonita-mxrngl5m1.jpg",
        "assets/galeria/meia-maratona-de-barra-bonita/meia-maratona-de-barra-bonita-mxrngl6g2.jpg"
      ]
    },
    {
      nome: "Corrida Unesp de Ourinhos",
      data: "2026-11-08",
      fotos: [
        "assets/galeria/corrida-unesp-de-ourinhos/corrida-unesp-de-ourinhos-mxrnhsj20.jpg"
      ]
    },
    {
      nome: "Corrida Flash Back de Assis",
      data: "2026-11-14",
      fotos: [
        "assets/galeria/corrida-flash-back-de-assis/corrida-flash-back-de-assis-mxrnin4t0.jpg",
        "assets/galeria/corrida-flash-back-de-assis/corrida-flash-back-de-assis-mxrnin5s1.jpg",
        "assets/galeria/corrida-flash-back-de-assis/corrida-flash-back-de-assis-mxrnin6s2.jpg",
        "assets/galeria/corrida-flash-back-de-assis/corrida-flash-back-de-assis-mxrnin7q3.jpg"
      ]
    },
    {
      nome: "Corrida Noturna de Chavantes",
      data: "2026-12-05",
      fotos: [
        "assets/galeria/corrida-noturna-de-chavantes/corrida-noturna-de-chavantes-mxrnj90i0.jpg",
        "assets/galeria/corrida-noturna-de-chavantes/corrida-noturna-de-chavantes-mxrnj91j1.jpg"
      ]
    },
    {
      nome: "Corrida Aniversario de Ourinhos",
      data: "2026-12-13",
      fotos: [
        "assets/galeria/corrida-aniversario-de-ourinhos/corrida-aniversario-de-ourinhos-mxrnjopw0.jpg",
        "assets/galeria/corrida-aniversario-de-ourinhos/corrida-aniversario-de-ourinhos-mxrnjorl1.jpg"
      ]
    }
  ],

  /* Pódios: posição 1, 2, 3 = ouro, prata, bronze; do 4º em diante a medalha é laranja. Lista vazia esconde a seção */
  podios: [
    {
      atleta: "Equipe Pace Zero",
      posicao: 2,
      categoria: "Maior equipe",
      corrida: "Corrida de Irapé",
      distancia: "5 km",
      foto: "assets/galeria/Irape/3.jpg"
    },
    {
      atleta: "Leandro",
      posicao: 2,
      categoria: "Categoria 35 a 39",
      corrida: "Corrida de Irapé",
      distancia: "5 km",
      foto: "assets/galeria/Podi/i1.jpg"
    },
    {
      atleta: "Jordana",
      posicao: 4,
      categoria: "Geral feminino",
      corrida: "Corrida de Irapé",
      distancia: "5 km",
      foto: "assets/galeria/Podi/i3.jpg"
    },
    {
      atleta: "Rayanne",
      posicao: 5,
      categoria: "Categoria 30 a 34",
      corrida: "Corrida de Irapé",
      distancia: "5 km",
      foto: "assets/galeria/Podi/i2.jpg"
    },
    {
      atleta: "Equipe Pace Zero",
      posicao: 2,
      corrida: "Corrida Noturna de Chavantes",
      distancia: "5",
      foto: "assets/galeria/Podi/equipe-pace-zero-mxrndysy0.jpg",
      categoria: "2 Maior Equipe"
    },
    {
      atleta: "Equipe Pace Zero",
      posicao: 5,
      categoria: "5 Maior Equipe em Assis",
      corrida: "Flash Back Night Run",
      distancia: "5",
      foto: "assets/galeria/Podi/equipe-pace-zero-mxrnl5s20.jpg"
    }
  ],

  /* Parceiros e patrocinadores */
  parceiros: [
    {
      nome: "Guacira Alimentos",
      logo: "assets/parceiros/Guacira.jpg",
      link: "https://instagram.com/alimentosguacira"
    },
    {
      nome: "Anhanguera",
      logo: "assets/parceiros/anhanguera.jpeg",
      link: "https://instagram.com/anhanguera_santa_cruz_01"
    },
    {
      nome: "Pegasus",
      logo: "assets/parceiros/pegasus.jpg",
      link: "https://instagram.com/pegasusservicoscontabeis"
    },
    {
      nome: "Santa cruz utilidades",
      logo: "assets/parceiros/sc.jpg",
      link: "https://instagram.com/santacruzutilidades"
    },
    {
      nome: "Bruna Honorato Studio de Pilates",
      logo: "assets/parceiros/bruna.jpeg",
      link: "https://www.instagram.com/unnebrunahonorato/"
    },
    {
      nome: "Bunitus Burguer",
      link: "https://www.instagram.com/bunitusburger/",
      logo: "assets/parceiros/bunitus-burguer-mxrh9b710.jpg"
    }
  ],
};
