const RESSALVA_TAXA = "*Isenção da taxa válida somente mediante a troca da bateria.";

export const loja = {
  nome: "Atacadão das Baterias",
  nomeCompleto: "Atacadão das Baterias Ponta Grossa",
  cnpj: "46.400.502/0001-00",
  whatsapp: { numero: "5542999337031", exibicao: "(42) 99933-7031" },
  telefone: { href: "tel:+554230271079", exibicao: "(42) 3027-1079" },
  email: "pontagrossa@atacadaodasbaterias.com.br",
  endereco: {
    rua: "Av. Ernesto Vilela, 295",
    complemento: "Loja 02, térreo",
    bairro: "Centro",
    cidade: "Ponta Grossa",
    uf: "PR",
    cep: "84010-460",
    linha: "Av. Ernesto Vilela, 295, loja 02, Centro, Ponta Grossa/PR",
  },
  horario: {
    semana: "Segunda a sexta, das 8h às 18h",
    sabado: "Sábado, das 8h às 12h",
    curto: "Seg. a sex. 8h às 18h, sáb. 8h às 12h",
  },
  instagram: {
    url: "https://www.instagram.com/atacadaodasbaterias.pg/",
    exibicao: "@atacadaodasbaterias.pg",
  },
  facebook: { url: "https://www.facebook.com/atacadaodasbateriaspg" },
  mapa: {
    url: "https://www.google.com/maps/search/?api=1&query=Av.%20Ernesto%20Vilela%2C%20295%2C%20Centro%2C%20Ponta%20Grossa%20-%20PR%2C%2084010-460",
    rotulo: "Ver no mapa",
    alt: "Mapa do Centro de Ponta Grossa com a loja marcada na Av. Ernesto Vilela, perto da R. Riachuelo e da R. Prefeito Brasílio Ribas",
    creditos: { texto: "© OpenStreetMap", url: "https://www.openstreetmap.org/copyright" },
  },
} as const;

export const seo = {
  titulo: "Bateria em Ponta Grossa | Atacadão das Baterias",
  descricao:
    "Ficou sem bateria? Entregamos e instalamos em Ponta Grossa. Baterias para carro, caminhão, moto e uso estacionário. Chame no WhatsApp ou ligue.",
  ogTitulo: "Ficou sem bateria? Nós vamos até você!",
  ogDescricao:
    "Entrega e instalação de bateria em Ponta Grossa, para carro, caminhão e moto. Chame no WhatsApp ou ligue para a loja.",
} as const;

export const nav = [
  { rotulo: "Como funciona", id: "como-funciona" },
  { rotulo: "Baterias", id: "baterias" },
  { rotulo: "A loja", id: "loja" },
  { rotulo: "Dúvidas", id: "duvidas" },
] as const;

export const acoes = {
  whatsapp: "Chamar no WhatsApp",
  ligar: "Ligar para a loja",
  rota: "Ver no mapa",
} as const;

export const hero = {
  titulo: ["Ficou sem bateria?", "Nós vamos até você!"],
  apoio: "Atendimento rápido e prático em Ponta Grossa, sem taxa de atendimento na troca da bateria.",
  mensagem:
    "Oi! Fiquei sem bateria em Ponta Grossa e preciso que venham até mim. Meu veículo é: ",
} as const;

export const passos = {
  titulo: ["Como funciona", "a troca da bateria"],
  apoio:
    "Em Ponta Grossa, levamos a bateria até o veículo e instalamos, sem taxa de atendimento na troca*.",
  itens: [
    {
      titulo: "Chame a loja",
      texto: "Mande o modelo e o ano do veículo pelo WhatsApp, ou ligue. Diga também em que bairro ele está.",
    },
    {
      titulo: "Confirme a bateria",
      texto: "Indicamos a bateria que serve no seu veículo e as marcas que temos para ele.",
    },
    {
      titulo: "Instalamos no local",
      texto: "Entregamos e instalamos onde o veículo está. Se ele ainda roda, você pode trazer até a loja.",
    },
    {
      titulo: "Entregue a usada",
      texto: "A venda é à base de troca. A bateria velha fica com a gente e segue para reciclagem.",
    },
  ],
  ressalva: RESSALVA_TAXA,
} as const;

export const veiculos = {
  titulo: ["Energia para", "o seu veículo!"],
  apoio:
    "Escolha o seu caso. A mensagem do WhatsApp já sai escrita, e você só completa com os dados que faltam.",
  itens: [
    {
      id: "carros",
      titulo: "Carros",
      texto: "Carro com start-stop pede bateria EFB ou AGM, e temos as duas. Para os demais, a convencional.",
      mensagem: "Oi! Preciso de bateria para o meu carro. O modelo e o ano são: ",
    },
    {
      id: "caminhoes",
      titulo: "Caminhões",
      texto: "Muitos caminhões usam duas baterias. Informe o modelo, o ano e quantas você precisa trocar.",
      mensagem:
        "Oi! Preciso de bateria para caminhão. O modelo, o ano e a quantidade são: ",
    },
    {
      id: "motos",
      titulo: "Motos",
      texto: "O tamanho muda de uma moto para outra. Mande o modelo e o ano, ou uma foto da bateria atual.",
      mensagem: "Oi! Preciso de bateria para a minha moto. O modelo e o ano são: ",
    },
    {
      id: "estacionarias",
      titulo: "Estacionárias",
      texto: "Ficam num lugar fixo e alimentam equipamentos, como em sistemas de energia solar.",
      mensagem: "Oi! Preciso de uma bateria estacionária. Vou usar para: ",
    },
  ],
} as const;

export const marcas = {
  titulo: ["As marcas que você", "encontra na loja"],
  apoio:
    "Se você já usa uma marca, peça por ela. Se não tem preferência, mostramos as que servem no seu veículo. Para uso estacionário, também temos Freedom.",
  itens: [
    {
      id: "moura",
      nome: "Moura",
      texto: "Para carro, caminhão e uso estacionário. Na linha de carros há EFB e AGM, para start-stop.",
    },
    {
      id: "heliar",
      nome: "Heliar",
      texto: "Para carro e caminhão. Na linha de carros há opções convencionais, EFB e AGM.",
    },
    {
      id: "zetta",
      nome: "Zetta",
      texto: "Para carro e caminhão. Informe o modelo e o ano para saber qual serve no seu.",
    },
    {
      id: "excell",
      nome: "Excell",
      texto: "Para carro, nas versões convencional e EFB, que é a usada em carro com start-stop.",
    },
    {
      id: "haizer",
      nome: "Haizer",
      texto: "Para moto, em vários tamanhos. O modelo e o ano da moto definem qual serve.",
    },
  ],
} as const;

export const sintomas = {
  titulo: ["Será que", "é a bateria?"],
  apoio:
    "Marque os sinais que o seu veículo está dando. A mensagem é montada com o que você marcou.",
  itens: [
    { id: "partida-lenta", rotulo: "Motor gira devagar na partida", frase: "o motor gira devagar na partida" },
    { id: "clique", rotulo: "Só faz um clique ao ligar", frase: "só faz um clique quando tento ligar" },
    { id: "farol-fraco", rotulo: "Farol e painel mais fracos", frase: "o farol e o painel estão mais fracos" },
    { id: "luz-painel", rotulo: "Luz da bateria acesa no painel", frase: "a luz da bateria está acesa no painel" },
    { id: "chupeta", rotulo: "Só pega com chupeta", frase: "só pega com chupeta" },
    { id: "parado", rotulo: "Não liga depois de dias parado", frase: "não liga depois de alguns dias parado" },
  ],
  vazio: "Marque pelo menos um sinal para ver o que ele pode indicar e montar a mensagem.",
  resultado: {
    um: "Esse sinal pode ser bateria fraca, mas o alternador ou outra peça também pode causar. Mande a mensagem, que a gente orienta você.",
    varios:
      "Esses sinais juntos podem ser bateria fraca, mas também problema no alternador ou em outra peça. Mande a mensagem, que a gente orienta você.",
  },
  // Mensagem final: mensagemInicio + frases separadas por vírgula + mensagemFim.
  mensagemInicio: "Oi! Meu veículo está com problema: ",
  mensagemFim: ". Pode ser a bateria? O modelo e o ano são: ",
  limpar: "Limpar marcações",
} as const;

export const espaco = {
  titulo: ["A loja fica na", "Av. Ernesto Vilela"],
  apoio:
    "Você pode vir escolher a bateria no balcão ou trazer o veículo para fazer a troca aqui, no Centro de Ponta Grossa.",
  enderecoTitulo: "Endereço",
  horarioTitulo: "Horário da loja",
  fotos: [
    {
      id: "fachada",
      alt: "Fachada do Atacadão das Baterias em Ponta Grossa, com placa azul e branca e os telefones da loja",
      legenda: "A fachada, com a placa azul e branca",
    },
    {
      id: "interior",
      alt: "Interior da loja com baterias empilhadas ao longo das paredes e um expositor verde no centro",
      legenda: "O estoque fica à vista no salão",
    },
  ],
} as const;

export const duvidas = {
  titulo: ["Dúvidas antes", "de trocar a bateria"],
  apoio: "Se a sua não estiver aqui, pergunte para a loja pelo WhatsApp ou pelo telefone.",
  itens: [
    {
      id: "taxa",
      pergunta: "Vocês cobram taxa para vir até mim?",
      resposta:
        "Em Ponta Grossa, não cobramos taxa de atendimento quando você troca a bateria com a gente. Se não houver troca, o atendimento é cobrado.",
    },
    {
      id: "bateria-usada",
      pergunta: "Preciso entregar a bateria usada?",
      resposta:
        "Sim. A venda é à base de troca: você entrega a bateria usada ao receber a nova, e ela segue para reciclagem. Se você não tem mais a antiga, avise antes de fechar o pedido.",
    },
    {
      id: "garantia",
      pergunta: "Qual é a garantia da bateria?",
      resposta:
        "A garantia é do fabricante e vai de 12 a 24 meses, conforme o modelo. Pergunte o prazo da bateria indicada para o seu veículo antes de fechar.",
    },
    {
      id: "qual-bateria",
      pergunta: "Como sei qual bateria serve no meu veículo?",
      resposta:
        "Mande o modelo, o ano e o motor pelo WhatsApp. Se puder, envie também uma foto da bateria atual com a etiqueta aparecendo. Com isso conferimos o tamanho, a capacidade e o lado dos polos.",
    },
    {
      id: "start-stop",
      pergunta: "Meu carro tem start-stop. Muda alguma coisa?",
      resposta:
        "Muda. O start-stop desliga o motor nas paradas e liga de novo em seguida, então a bateria trabalha mais. Esses carros usam EFB ou AGM, e temos os dois tipos. Se o seu saiu de fábrica com AGM, a troca deve ser por outra AGM.",
    },
    {
      id: "onde-quando",
      pergunta: "Onde e em que horário vocês atendem?",
      resposta:
        "Vamos até você em Ponta Grossa. A loja abre de segunda a sexta, das 8h às 18h, e no sábado, das 8h às 12h. Fica na Av. Ernesto Vilela, 295, loja 02, no Centro.",
    },
    {
      id: "caminhao-estacionaria",
      pergunta: "Tem bateria para caminhão e estacionária?",
      resposta:
        "Tem. Para caminhão, trabalhamos com Moura, Heliar e Zetta. Para uso estacionário, com Freedom e Moura. No caminhão, informe o modelo e quantas baterias ele usa. Na estacionária, conte o que ela vai alimentar.",
    },
  ],
} as const;

export const contato = {
  titulo: ["Precisou de bateria?", "Chame o Atacadão!"],
  apoio:
    "Conte qual é o veículo e onde ele está. Separe a bateria usada, porque a venda é à base de troca.",
  formTitulo: "Monte a sua mensagem",
  campos: {
    nome: { rotulo: "Seu nome", placeholder: "Como podemos chamar você", erro: "Preencha o seu nome." },
    veiculo: { rotulo: "Bateria para", placeholder: "Escolha uma opção", erro: "Escolha para que é a bateria." },
    modelo: { rotulo: "Modelo", placeholder: "Ex.: Onix 1.0", erro: "Informe o modelo ou onde vai usar." },
    ano: { rotulo: "Ano (opcional)", placeholder: "Ex.: 2019" },
    bairro: { rotulo: "Bairro em Ponta Grossa (opcional)", placeholder: "Ex.: Uvaranas" },
    detalhe: { rotulo: "O que aconteceu? (opcional)", placeholder: "Ex.: não liga desde hoje cedo" },
  },
  tipos: ["Carro", "Caminhão", "Moto", "Estacionária"],
  enviar: "Chamar no WhatsApp",
  enviando: "Abrindo o WhatsApp...",
  enviado: "A mensagem está pronta no WhatsApp. Se ele não abriu, ligue para a loja.",
  aviso:
    "O botão abre o WhatsApp com a mensagem pronta para você enviar. O site não guarda os seus dados.",
  // Uma linha por campo: se o campo ficar vazio, remova a linha inteira.
  modeloMensagem:
    "Oi! Meu nome é {nome} e preciso de bateria.\nTipo: {veiculo}\nModelo: {modelo}\nAno: {ano}\nBairro: {bairro}\nO que aconteceu: {detalhe}",
} as const;

export const rodape = {
  frase: "Baterias automotivas, para motos, para caminhões e estacionárias.",
  legais: [
    { rotulo: "Privacidade", href: "/privacidade" },
    { rotulo: "Cookies", href: "/cookies" },
    { rotulo: "Termos de uso", href: "/termos" },
    { rotulo: "Preferências de cookies", href: "#cookies" },
  ],
  direitos: "Atacadão das Baterias, CNPJ 46.400.502/0001-00. Todos os direitos reservados.",
} as const;

export const naoEncontrada = {
  titulo: ["Não achamos", "esta página"],
  texto: "O endereço pode ter mudado. Volte ao início ou chame a loja no WhatsApp.",
  voltar: "Voltar ao início",
} as const;
