import type { Pagina } from "./tipos";

// Exames disponíveis no consultório, confirmados pela Dra. Vanessa em dez/2026.
export const pagina: Pagina = {
  slug: "exames",
  rotulo: "Exames no consultório",
  titulo: "Exames do coração em Criciúma: Holter, MAPA, ECG e mais",
  tituloSeo: "Holter, MAPA, ECG e ecocardiograma em Criciúma",
  descricao:
    "Holter de 24 horas a 5 dias, MAPA, MRPA, ECG, ecocardiograma, VOP, polissonografia domiciliar e bioimpedância em Criciúma. Agende sua consulta.",
  resumo:
    "No consultório, na Aura Neurologia, em Criciúma, você faz os principais exames do coração sem precisar ir a outro lugar. São exames simples, sem agulhas nem cortes. Eu peço cada um quando ele ajuda a responder uma dúvida da consulta e explico o resultado junto com a sua história.",
  blocos: [
    {
      titulo: "Quais exames estão disponíveis no consultório?",
      itens: [
        "Eletrocardiograma (ECG), com laudo.",
        "Holter, de 24 horas até 5 dias, com laudo.",
        "MAPA, a monitorização ambulatorial da pressão arterial por 24 horas.",
        "MRPA, a monitorização residencial da pressão arterial.",
        "Ecocardiograma transtorácico, o ultrassom do coração.",
        "VOP, a velocidade de onda de pulso.",
        "Polissonografia domiciliar, o exame do sono feito em casa.",
        "Bioimpedância, com laudo médico.",
      ],
    },
    {
      titulo: "O que é o eletrocardiograma (ECG)?",
      paragrafos: [
        "O eletrocardiograma registra a atividade elétrica do coração por alguns segundos. Pequenos adesivos são colocados no peito, nos braços e nas pernas, e você fica deitado e quieto. O exame não dói e nenhuma eletricidade entra no corpo.",
        "Ele mostra o ritmo e a frequência do coração e pode mostrar sinais de sobrecarga, bloqueios na condução elétrica ou um infarto antigo.",
      ],
    },
    {
      titulo: "Como é o exame Holter?",
      paragrafos: [
        "O Holter é um eletrocardiograma que grava o ritmo do coração enquanto você segue a sua rotina. Os eletrodos ficam colados no peito, ligados a um pequeno gravador. No consultório, ele pode ficar de 24 horas até 5 dias.",
        "Ficar mais dias ajuda a flagrar palpitações e tonturas que não acontecem todo dia. O Holter também investiga desmaios e mostra o efeito de remédios para o coração.",
      ],
    },
    {
      titulo: "MAPA e MRPA: qual é a diferença?",
      paragrafos: [
        "A MAPA mede a pressão sozinha, várias vezes, durante 24 horas, com um manguito no braço ligado a um pequeno aparelho. Ela mostra como a pressão se comporta na rotina e durante o sono.",
        "Na MRPA, você mesmo mede a pressão em casa, com um aparelho, de manhã e à noite, por alguns dias. As duas ajudam a descobrir quem tem a pressão alta só no consultório (o efeito do “avental branco”) ou só fora dele, e a ajustar o tratamento.",
      ],
    },
    {
      titulo: "O que é o ecocardiograma?",
      paragrafos: [
        "É o ultrassom do coração, feito com um aparelho apoiado no peito, como o ultrassom de outras partes do corpo. Ele mostra o tamanho do coração, a força com que ele bombeia o sangue e o funcionamento das valvas, o que ajuda a investigar sopros, falta de ar e inchaço.",
      ],
    },
    {
      titulo: "VOP, polissonografia e bioimpedância: para que servem?",
      paragrafos: [
        "A VOP, ou velocidade de onda de pulso, avalia a rigidez das artérias. Artérias mais rígidas são um sinal do envelhecimento dos vasos e ajudam a entender o risco cardiovascular, principalmente em quem tem pressão alta.",
        "A polissonografia domiciliar é o exame do sono feito em casa, para investigar a apneia do sono. A apneia está ligada à pressão alta difícil de controlar e a arritmias, como a fibrilação atrial.",
        "A bioimpedância mostra a composição do corpo: gordura, músculo e água. Com o laudo médico, ela ajuda a acompanhar o cardiometabolismo e o peso de forma mais completa do que a balança.",
      ],
    },
    {
      titulo: "Como se preparar para os exames?",
      paragrafos: ["Ao agendar, você recebe as orientações do exame. Em geral, valem estes cuidados:"],
      itens: [
        "Holter e MAPA: tome banho antes, porque não é possível molhar o aparelho durante o exame. Vá com camisa larga e mantenha a sua rotina.",
        "Anote no diário os horários dos remédios, das refeições, do sono, das atividades e de qualquer sintoma.",
        "Na MAPA, quando o manguito apertar, deixe o braço parado e relaxado. À noite, não durma sobre esse braço.",
        "Tome os seus remédios como o médico orientou e leve a lista com doses e horários.",
      ],
    },
  ],
  quandoProcurar: {
    titulo: "Quando conversar sobre esses exames",
    itens: [
      "Você sente o coração disparar, falhar ou bater fora do ritmo.",
      "Você teve um desmaio ou a sensação de que ia desmaiar.",
      "A sua pressão fica alta no consultório e normal em casa, ou o contrário.",
      "Você ronca alto, acorda cansado ou alguém já notou pausas na sua respiração durante o sono.",
      "Você tem falta de ar, inchaço nas pernas ou um sopro no coração.",
      "Você quer acompanhar o peso e o cardiometabolismo com mais precisão.",
    ],
  },
  urgencia:
    "Se surgir dor forte no peito, falta de ar intensa ou desmaio, durante o exame ou fora dele, não espere: procure o pronto-socorro ou ligue para o SAMU 192.",
  areas: ["Laudo de Exames"],
  relacionadas: ["palpitacao-e-arritmia", "pressao-alta"],
  fontes: [
    {
      nome: "Diretriz da Sociedade Brasileira de Cardiologia sobre a Análise e Emissão de Laudos Eletrocardiográficos – 2022, Arq Bras Cardiol. 2022;119(4):638-680",
      url: "https://www.scielo.br/j/abc/a/4QcQvX3T6kZBjNQLzrt5cXj/?lang=pt",
    },
    {
      nome: "Diretrizes Brasileiras de Medidas da Pressão Arterial Dentro e Fora do Consultório – 2023, Arq Bras Cardiol. 2024;121(4):e20240113",
      url: "https://www.scielo.br/j/abc/a/bCSMjJJ39tB9ZKHpsS7j7sz/?lang=pt",
    },
    {
      nome: "Diretriz Brasileira de Hipertensão Arterial – 2025 (SBC, SBH e SBN). Arq Bras Cardiol. 2025;122(9):e20250624",
      url: "https://www.scielo.br/j/abc/a/BXT7Vk4B9VKQnJFsJhgJ4Hn/",
    },
    {
      nome: "MedlinePlus (Biblioteca Nacional de Medicina dos EUA): Holter heart monitor",
      url: "https://medlineplus.gov/ency/article/003877.htm",
    },
  ],
  mensagemWhatsApp: "Olá! Gostaria de agendar um exame ou uma consulta com a Dra. Vanessa Damin",
  revisadoEm: "2026-12-08",
};
