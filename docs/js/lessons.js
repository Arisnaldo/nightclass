/* Mapa de níveis, exemplos e exercícios. Os IDs identificam o progresso salvo. */
window.NC_DATA = {
  levels: [
    {"n":1,"name":"Primeiras palavras","blurb":"Veja a imagem, ouça a palavra e escolha a resposta."},
    {"n":2,"name":"Frases simples","blurb":"Use palavras conhecidas em frases de três a cinco palavras."},
    {"n":3,"name":"Complete a frase","blurb":"Pratique primeiro com opções. Depois, digite só a palavra que falta."},
    {"n":4,"name":"Dia a dia","blurb":"Fale de rotina, dias, horas e clima."},
    {"n":5,"name":"Perguntas","blurb":"Pergunte onde, o que e quem. Pratique respostas curtas."},
    {"n":6,"name":"Passado","blurb":"Conte o que fez ontem e faça perguntas sobre o que aconteceu."},
    {"n":7,"name":"Lugares e viagens","blurb":"Peça informações, encontre um lugar e faça um pedido."},
    {"n":8,"name":"Futuro e planos","blurb":"Diga o que quer fazer e combine horários."},
    {"n":9,"name":"Conversas","blurb":"Apresente-se, peça para repetir e dê sua opinião."},
    {"n":10,"name":"Mais formas de dizer","blurb":"Compare, dê conselhos e diga o que pode acontecer."}
  ],
  lessons: [
    {"id":"animais","level":1,"title":"Animais","icon":"🐾","kind":"words",
      "words": [
        {"en":"cat","pt":"gato","e":"🐱"},
        {"en":"dog","pt":"cachorro","e":"🐶"},
        {"en":"fish","pt":"peixe","e":"🐟"},
        {"en":"bird","pt":"pássaro","e":"🐦"},
        {"en":"cow","pt":"vaca","e":"🐄"},
        {"en":"horse","pt":"cavalo","e":"🐴"}
      ]
    },

    {"id":"frutas","level":1,"title":"Frutas","icon":"🍓","kind":"words",
      "words": [
        {"en":"apple","pt":"maçã","e":"🍎"},
        {"en":"banana","pt":"banana","e":"🍌"},
        {"en":"orange","pt":"laranja","e":"🍊"},
        {"en":"lemon","pt":"limão","e":"🍋"},
        {"en":"grape","pt":"uva","e":"🍇"},
        {"en":"pear","pt":"pera","e":"🍐"}
      ]
    },

    {"id":"casa","level":1,"title":"Dentro de casa","icon":"🏠","kind":"words",
      "words": [
        {"en":"book","pt":"livro","e":"📖"},
        {"en":"bed","pt":"cama","e":"🛏️"},
        {"en":"door","pt":"porta","e":"🚪"},
        {"en":"key","pt":"chave","e":"🔑"},
        {"en":"chair","pt":"cadeira","e":"🪑"},
        {"en":"phone","pt":"celular","e":"📱"}
      ]
    },

    {"id":"cores","level":1,"title":"Cores","icon":"🎨","kind":"words",
      "words": [
        {"en":"red","pt":"vermelho","e":"🔴"},
        {"en":"blue","pt":"azul","e":"🔵"},
        {"en":"green","pt":"verde","e":"🟢"},
        {"en":"yellow","pt":"amarelo","e":"🟡"},
        {"en":"black","pt":"preto","e":"⚫"},
        {"en":"white","pt":"branco","e":"⚪"}
      ]
    },

    {"id":"comida","level":1,"title":"Comida e bebida","icon":"🍕","kind":"words",
      "words": [
        {"en":"water","pt":"água","e":"💧"},
        {"en":"milk","pt":"leite","e":"🥛"},
        {"en":"bread","pt":"pão","e":"🍞"},
        {"en":"rice","pt":"arroz","e":"🍚"},
        {"en":"egg","pt":"ovo","e":"🥚"},
        {"en":"cheese","pt":"queijo","e":"🧀"}
      ]
    },

    {"id":"natureza","level":1,"title":"Natureza","icon":"🌳","kind":"words",
      "words": [
        {"en":"sun","pt":"sol","e":"☀️"},
        {"en":"moon","pt":"lua","e":"🌙"},
        {"en":"star","pt":"estrela","e":"⭐"},
        {"en":"tree","pt":"árvore","e":"🌳"},
        {"en":"rain","pt":"chuva","e":"🌧️"},
        {"en":"flower","pt":"flor","e":"🌸"}
      ]
    },

    {"id":"corpo","level":1,"title":"Corpo","icon":"✋","kind":"words",
      "words": [
        {"en":"hand","pt":"mão","e":"✋"},
        {"en":"eye","pt":"olho","e":"👁️"},
        {"en":"nose","pt":"nariz","e":"👃"},
        {"en":"ear","pt":"orelha","e":"👂"},
        {"en":"mouth","pt":"boca","e":"👄"},
        {"en":"arm","pt":"braço","e":"💪"}
      ]
    },

    {"id":"roupas","level":1,"title":"Roupas","icon":"👕","kind":"words",
      "words": [
        {"en":"shirt","pt":"camiseta","e":"👕"},
        {"en":"pants","pt":"calça","e":"👖"},
        {"en":"shoe","pt":"sapato","e":"👟"},
        {"en":"dress","pt":"vestido","e":"👗"},
        {"en":"hat","pt":"chapéu","e":"🎩"},
        {"en":"bag","pt":"bolsa","e":"👜"}
      ]
    },

    {"id":"transporte","level":1,"title":"Transportes","icon":"🚗","kind":"words",
      "words": [
        {"en":"car","pt":"carro","e":"🚗"},
        {"en":"bus","pt":"ônibus","e":"🚌"},
        {"en":"bike","pt":"bicicleta","e":"🚲"},
        {"en":"train","pt":"trem","e":"🚆"},
        {"en":"boat","pt":"barco","e":"⛵"},
        {"en":"plane","pt":"avião","e":"✈️"}
      ]
    },

    {"id":"numeros","level":1,"title":"Números de 1 a 6","icon":"🔢","kind":"words",
      "words": [
        {"en":"one","pt":"um","e":"1","num":true},
        {"en":"two","pt":"dois","e":"2","num":true},
        {"en":"three","pt":"três","e":"3","num":true},
        {"en":"four","pt":"quatro","e":"4","num":true},
        {"en":"five","pt":"cinco","e":"5","num":true},
        {"en":"six","pt":"seis","e":"6","num":true}
      ]
    },

    {"id":"ser","level":2,"icon":"🙋","kind":"phrases","title":"Eu sou, você é","tip":"Com I, use am. Com you, use are.","example":{"en":"I am Ana.","pt":"Eu sou a Ana."},
      "items": [
        {"t":"fill","pre":"I","post":"Leo.","answer":"am","pt":"Eu sou o Leo.","options":["am","are"]},
        {"t":"fill","pre":"You","post":"Ana.","answer":"are","pt":"Você é a Ana.","options":["am","are"]},
        {"t":"fill","pre":"I","post":"happy.","answer":"am","pt":"Eu estou feliz.","options":["am","are"]},
        {"t":"fill","pre":"You","post":"happy.","answer":"are","pt":"Você está feliz.","options":["am","are"]},
        {"t":"fill","pre":"I","post":"here.","answer":"am","pt":"Eu estou aqui.","options":["am","are"]}
      ]
    },

    {"id":"verbos","level":2,"icon":"🍽️","kind":"phrases","title":"Comer, beber e ler","tip":"Eat é comer, drink é beber e read é ler. Depois de I, use o verbo assim.","example":{"en":"I drink water.","pt":"Eu bebo água."},
      "items": [
        {"t":"fill","pre":"I","post":"bread.","answer":"eat","pt":"Eu como pão.","options":["eat","drink","read"]},
        {"t":"fill","pre":"I","post":"milk.","answer":"drink","pt":"Eu bebo leite.","options":["eat","drink","read"]},
        {"t":"fill","pre":"I","post":"books.","answer":"read","pt":"Eu leio livros.","options":["eat","drink","read"]},
        {"t":"fill","pre":"I","post":"pizza.","answer":"eat","pt":"Eu como pizza.","options":["eat","drink","read"]},
        {"t":"fill","pre":"I","post":"coffee.","answer":"drink","pt":"Eu bebo café.","options":["eat","drink","read"]}
      ]
    },

    {"id":"montar1","level":2,"icon":"🧩","kind":"phrases","title":"Monte sua primeira frase","tip":"Comece por I e coloque a ação logo depois.","example":{"en":"I drink water.","pt":"Eu bebo água."},
      "items": [
        {"t":"order","words":["I","eat","rice."],"pt":"Eu como arroz."},
        {"t":"order","words":["I","drink","milk."],"pt":"Eu bebo leite."},
        {"t":"order","words":["I","read","books."],"pt":"Eu leio livros."},
        {"t":"order","words":["I","eat","bread."],"pt":"Eu como pão."},
        {"t":"order","words":["I","am","happy."],"pt":"Eu estou feliz."}
      ]
    },

    {"id":"ter","level":2,"icon":"🎁","kind":"phrases","title":"Eu tenho, você tem","tip":"Use have depois de I ou you.","example":{"en":"I have a cat.","pt":"Eu tenho um gato."},
      "items": [
        {"t":"fill","pre":"I","post":"a dog.","answer":"have","pt":"Eu tenho um cachorro.","options":["have","like"]},
        {"t":"fill","pre":"You","post":"a bike.","answer":"have","pt":"Você tem uma bicicleta.","options":["have","like"]},
        {"t":"fill","pre":"I","post":"a book.","answer":"have","pt":"Eu tenho um livro.","options":["have","like"]},
        {"t":"fill","pre":"I","post":"your book.","answer":"like","pt":"Eu gosto do seu livro.","options":["have","like"]},
        {"t":"fill","pre":"You","post":"a key.","answer":"have","pt":"Você tem uma chave.","options":["have","like"]}
      ]
    },

    {"id":"artigos","level":2,"icon":"🔤","kind":"phrases","title":"Um ou uma","tip":"A vira an antes de um som de vogal, como em apple.","example":{"en":"I have an apple.","pt":"Eu tenho uma maçã."},
      "items": [
        {"t":"fill","pre":"I have","post":"dog.","answer":"a","pt":"Eu tenho um cachorro.","options":["a","an"]},
        {"t":"fill","pre":"I have","post":"egg.","answer":"an","pt":"Eu tenho um ovo.","options":["a","an"]},
        {"t":"fill","pre":"You have","post":"book.","answer":"a","pt":"Você tem um livro.","options":["a","an"]},
        {"t":"fill","pre":"I have","post":"orange.","answer":"an","pt":"Eu tenho uma laranja.","options":["a","an"]},
        {"t":"fill","pre":"You have","post":"phone.","answer":"a","pt":"Você tem um celular.","options":["a","an"]}
      ]
    },

    {"id":"plural","level":2,"icon":"📦","kind":"phrases","title":"Um e vários","tip":"Neste grupo de palavras, acrescente s para indicar mais de um.","example":{"en":"I have two cats.","pt":"Eu tenho dois gatos."},
      "items": [
        {"t":"fill","pre":"I have one","post":".","answer":"cat","pt":"Eu tenho um gato.","options":["cat","cats"]},
        {"t":"fill","pre":"I have two","post":".","answer":"dogs","pt":"Eu tenho dois cachorros.","options":["dogs","dog"]},
        {"t":"fill","pre":"I have three","post":".","answer":"books","pt":"Eu tenho três livros.","options":["books","book"]},
        {"t":"fill","pre":"I have one","post":".","answer":"key","pt":"Eu tenho uma chave.","options":["key","keys"]},
        {"t":"fill","pre":"I have two","post":".","answer":"apples","pt":"Eu tenho duas maçãs.","options":["apples","apple"]}
      ]
    },

    {"id":"este","level":2,"icon":"👉","kind":"phrases","title":"Este e aquele","tip":"This é este aqui. That é aquele ali.","example":{"en":"This is a cat.","pt":"Este aqui é um gato."},
      "items": [
        {"t":"fill","pre":"","post":"is a dog.","answer":"That","pt":"Aquele ali é um cachorro.","options":["This","That"]},
        {"t":"fill","pre":"","post":"is a bus.","answer":"This","pt":"Este aqui é um ônibus.","options":["This","That"]},
        {"t":"fill","pre":"","post":"is a car.","answer":"That","pt":"Aquele ali é um carro.","options":["This","That"]},
        {"t":"fill","pre":"","post":"is a book.","answer":"This","pt":"Este aqui é um livro.","options":["This","That"]},
        {"t":"fill","pre":"","post":"is a chair.","answer":"That","pt":"Aquela ali é uma cadeira.","options":["This","That"]}
      ]
    },

    {"id":"possessivos","level":2,"icon":"🧢","kind":"phrases","title":"Meu e seu","tip":"My significa meu ou minha. Your significa seu ou sua.","example":{"en":"This is my book.","pt":"Este é o meu livro."},
      "items": [
        {"t":"fill","pre":"This is","post":"phone.","answer":"your","pt":"Este é o seu celular.","options":["my","your"]},
        {"t":"fill","pre":"This is","post":"key.","answer":"my","pt":"Esta é a minha chave.","options":["my","your"]},
        {"t":"fill","pre":"That is","post":"car.","answer":"your","pt":"Aquele é o seu carro.","options":["my","your"]},
        {"t":"fill","pre":"This is","post":"bag.","answer":"my","pt":"Esta é a minha bolsa.","options":["my","your"]},
        {"t":"fill","pre":"That is","post":"dog.","answer":"your","pt":"Aquele é o seu cachorro.","options":["my","your"]}
      ]
    },

    {"id":"gostar","level":2,"icon":"❤️","kind":"phrases","title":"Do que eu gosto","tip":"Like significa gostar. Dá para usar I like com uma comida ou outra coisa de que você gosta.","example":{"en":"I like pizza.","pt":"Eu gosto de pizza."},
      "items": [
        {"t":"fill","pre":"I","post":"milk.","answer":"like","pt":"Eu gosto de leite.","options":["like","have"]},
        {"t":"fill","pre":"I","post":"an apple.","answer":"have","pt":"Eu tenho uma maçã.","options":["like","have"]},
        {"t":"fill","pre":"I","post":"cheese.","answer":"like","pt":"Eu gosto de queijo.","options":["like","have"]},
        {"t":"fill","pre":"I","post":"a cat.","answer":"have","pt":"Eu tenho um gato.","options":["like","have"]},
        {"t":"fill","pre":"I","post":"cats.","answer":"like","pt":"Eu gosto de gatos.","options":["like","have"]}
      ]
    },

    {"id":"montar1b","level":2,"icon":"🧩","kind":"phrases","title":"Revise suas primeiras frases","tip":"Leia a tradução e monte frases com as palavras que você já viu.","example":{"en":"I like apples.","pt":"Eu gosto de maçãs."},
      "items": [
        {"t":"order","words":["I","have","a","cat."],"pt":"Eu tenho um gato."},
        {"t":"order","words":["You","are","happy."],"pt":"Você está feliz."},
        {"t":"order","words":["This","is","my","book."],"pt":"Este é o meu livro."},
        {"t":"order","words":["I","eat","an","egg."],"pt":"Eu como um ovo."},
        {"t":"order","words":["That","is","your","car."],"pt":"Aquele é o seu carro."}
      ]
    },

    {"id":"onde","level":3,"icon":"📍","kind":"phrases","title":"Onde fica?","tip":"Use in para dentro, on para em cima e under para embaixo.","example":{"en":"The key is in the bag.","pt":"A chave está dentro da bolsa."},
      "items": [
        {"t":"fill","pre":"The cat is","post":"the bed.","answer":"under","pt":"O gato está debaixo da cama.","options":["in","on","under"]},
        {"t":"fill","pre":"The book is","post":"the chair.","answer":"on","pt":"O livro está em cima da cadeira.","options":["in","on","under"]},
        {"t":"fill","pre":"The phone is","post":"the bag.","answer":"in","pt":"O celular está dentro da bolsa.","options":["in","on","under"]},
        {"t":"fill","pre":"The dog is","post":"the chair.","answer":"under","pt":"O cachorro está debaixo da cadeira.","options":["in","on","under"]},
        {"t":"fill","pre":"The bag is","post":"the bed.","answer":"on","pt":"A bolsa está em cima da cama.","options":["in","on","under"]}
      ]
    },

    {"id":"livre","level":3,"icon":"✍️","kind":"phrases","title":"Ele e ela","tip":"He significa ele. She significa ela. Em ambos os casos, use is.","example":{"en":"He is here.","pt":"Ele está aqui."},
      "items": [
        {"t":"fill","pre":"","post":"is at home.","answer":"She","pt":"Ela está em casa.","options":["He","She"]},
        {"t":"fill","pre":"","post":"is happy.","answer":"He","pt":"Ele está feliz.","options":["He","She"]},
        {"t":"fill","pre":"","post":"is here.","answer":"She","pt":"Ela está aqui.","options":["He","She"]},
        {"t":"fill","pre":"","post":"is at home.","answer":"He","pt":"Ele está em casa.","options":["He","She"]},
        {"t":"fill","pre":"","post":"is happy.","answer":"She","pt":"Ela está feliz.","options":["He","She"]}
      ]
    },

    {"id":"montar2","level":3,"icon":"🧠","kind":"phrases","title":"Em casa e por perto","tip":"Monte a frase a partir de quem ou do que aparece na tradução.","example":{"en":"She is at home.","pt":"Ela está em casa."},
      "items": [
        {"t":"order","words":["He","is","happy."],"pt":"Ele está feliz."},
        {"t":"order","words":["She","is","here."],"pt":"Ela está aqui."},
        {"t":"order","words":["The","cat","is","under","the","bed."],"pt":"O gato está debaixo da cama."},
        {"t":"order","words":["The","book","is","on","the","chair."],"pt":"O livro está em cima da cadeira."},
        {"t":"order","words":["The","key","is","in","the","bag."],"pt":"A chave está dentro da bolsa."}
      ]
    },

    {"id":"ser-d","level":3,"icon":"✏️","kind":"phrases","title":"Complete com am, is ou are","tip":"I am, you are, he is e she is. Você vai digitar só a palavra que falta.","example":{"en":"She is happy.","pt":"Ela está feliz."},
      "items": [
        {"t":"fill","pre":"He","post":"here.","answer":"is","pt":"Ele está aqui.","options":["am","is","are"]},
        {"t":"fill","pre":"I","post":"Ana.","answer":"am","pt":"Eu sou a Ana.","options":["am","is","are"]},
        {"t":"fill","pre":"You","post":"here.","answer":"are","pt":"Você está aqui.","mode":"type"},
        {"t":"fill","pre":"I","post":"happy.","answer":"am","pt":"Eu estou feliz.","mode":"type"},
        {"t":"fill","pre":"She","post":"at home.","answer":"is","pt":"Ela está em casa.","mode":"type"}
      ]
    },

    {"id":"ter-d","level":3,"icon":"🎁","kind":"phrases","title":"Have e has","tip":"Use have com I ou you e has com he ou she.","example":{"en":"He has a dog.","pt":"Ele tem um cachorro."},
      "items": [
        {"t":"fill","pre":"I","post":"a bike.","answer":"have","pt":"Eu tenho uma bicicleta.","options":["have","has"]},
        {"t":"fill","pre":"She","post":"a cat.","answer":"has","pt":"Ela tem um gato.","options":["have","has"]},
        {"t":"fill","pre":"You","post":"a bag.","answer":"have","pt":"Você tem uma bolsa.","mode":"type"},
        {"t":"fill","pre":"He","post":"a book.","answer":"has","pt":"Ele tem um livro.","mode":"type"},
        {"t":"fill","pre":"She","post":"an apple.","answer":"has","pt":"Ela tem uma maçã.","mode":"type"}
      ]
    },

    {"id":"art-d","level":3,"icon":"🔤","kind":"phrases","title":"A ou an, sem olhar","tip":"Use an quando a palavra seguinte começar com som de vogal.","example":{"en":"She has an egg.","pt":"Ela tem um ovo."},
      "items": [
        {"t":"fill","pre":"He has","post":"bike.","answer":"a","pt":"Ele tem uma bicicleta.","options":["a","an"]},
        {"t":"fill","pre":"She has","post":"apple.","answer":"an","pt":"Ela tem uma maçã.","options":["a","an"]},
        {"t":"fill","pre":"I have","post":"book.","answer":"a","pt":"Eu tenho um livro.","mode":"type"},
        {"t":"fill","pre":"He has","post":"orange.","answer":"an","pt":"Ele tem uma laranja.","mode":"type"},
        {"t":"fill","pre":"You have","post":"phone.","answer":"a","pt":"Você tem um celular.","mode":"type"}
      ]
    },

    {"id":"cores-d","level":3,"icon":"🌈","kind":"phrases","title":"Como dizer a cor","tip":"Quando a cor descreve um objeto, ela vem antes dele.","example":{"en":"I have a red bag.","pt":"Eu tenho uma bolsa vermelha."},
      "items": [
        {"t":"fill","pre":"She has a","post":"car.","answer":"blue","pt":"Ela tem um carro azul.","options":["red","blue","green"]},
        {"t":"fill","pre":"He has a","post":"shirt.","answer":"green","pt":"Ele tem uma camiseta verde.","options":["red","blue","green"]},
        {"t":"fill","pre":"I have a","post":"bag.","answer":"blue","pt":"Eu tenho uma bolsa azul.","mode":"type"},
        {"t":"fill","pre":"She has a","post":"bike.","answer":"red","pt":"Ela tem uma bicicleta vermelha.","mode":"type"},
        {"t":"fill","pre":"You have a","post":"bag.","answer":"green","pt":"Você tem uma bolsa verde.","mode":"type"}
      ]
    },

    {"id":"animais-d","level":3,"icon":"🐾","kind":"phrases","title":"O que eles comem","tip":"Com he, she ou um animal no singular, eat vira eats e drink vira drinks.","example":{"en":"The cat eats fish.","pt":"O gato come peixe."},
      "items": [
        {"t":"fill","pre":"The dog","post":"water.","answer":"drinks","pt":"O cachorro bebe água.","options":["eats","drinks"]},
        {"t":"fill","pre":"The dog","post":"meat.","answer":"eats","pt":"O cachorro come carne.","options":["eats","drinks"]},
        {"t":"fill","pre":"The cat","post":"water.","answer":"drinks","pt":"O gato bebe água.","mode":"type"},
        {"t":"fill","pre":"She","post":"fish.","answer":"eats","pt":"Ela come peixe.","mode":"type"},
        {"t":"fill","pre":"He","post":"milk.","answer":"drinks","pt":"Ele bebe leite.","mode":"type"}
      ]
    },

    {"id":"comida-d","level":3,"icon":"🍽️","kind":"phrases","title":"Eu gosto, ela gosta","tip":"Use like com I e likes com he ou she.","example":{"en":"She likes pizza.","pt":"Ela gosta de pizza."},
      "items": [
        {"t":"fill","pre":"I","post":"coffee.","answer":"like","pt":"Eu gosto de café.","options":["like","likes"]},
        {"t":"fill","pre":"He","post":"rice.","answer":"likes","pt":"Ele gosta de arroz.","options":["like","likes"]},
        {"t":"fill","pre":"You","post":"cheese.","answer":"like","pt":"Você gosta de queijo.","mode":"type"},
        {"t":"fill","pre":"She","post":"apples.","answer":"likes","pt":"Ela gosta de maçãs.","mode":"type"},
        {"t":"fill","pre":"He","post":"bread.","answer":"likes","pt":"Ele gosta de pão.","mode":"type"}
      ]
    },

    {"id":"montar3","level":3,"icon":"🧠","kind":"phrases","title":"Revise as frases do nível","tip":"Procure o sujeito e o verbo antes de acrescentar o resto da frase.","example":{"en":"He has a blue bike.","pt":"Ele tem uma bicicleta azul."},
      "items": [
        {"t":"order","words":["She","has","a","red","bag."],"pt":"Ela tem uma bolsa vermelha."},
        {"t":"order","words":["The","cat","drinks","water."],"pt":"O gato bebe água."},
        {"t":"order","words":["He","likes","apples."],"pt":"Ele gosta de maçãs."},
        {"t":"order","words":["It","is","in","my","bag."],"pt":"Está dentro da minha bolsa."},
        {"t":"order","words":["She","has","an","orange."],"pt":"Ela tem uma laranja."}
      ]
    },

    {"id":"dias","level":4,"icon":"📅","kind":"phrases","title":"Dias da semana","tip":"Use on antes do dia e comece o nome com letra maiúscula.","example":{"en":"I work on Monday.","pt":"Eu trabalho na segunda-feira."},
      "items": [
        {"t":"fill","pre":"I study on","post":".","answer":"Tuesday","pt":"Eu estudo na terça-feira.","options":["Monday","Tuesday","Friday"]},
        {"t":"fill","pre":"I work on","post":".","answer":"Friday","pt":"Eu trabalho na sexta-feira.","options":["Monday","Tuesday","Friday"]},
        {"t":"fill","pre":"I study on","post":".","answer":"Monday","pt":"Eu estudo na segunda-feira.","options":["Monday","Tuesday","Friday"]},
        {"t":"fill","pre":"I work on","post":".","answer":"Tuesday","pt":"Eu trabalho na terça-feira.","options":["Monday","Tuesday","Friday"]},
        {"t":"fill","pre":"I study on","post":".","answer":"Friday","pt":"Eu estudo na sexta-feira.","options":["Monday","Tuesday","Friday"]}
      ]
    },

    {"id":"meses1","level":4,"icon":"🗓️","kind":"phrases","title":"Janeiro, fevereiro e março","tip":"Use in antes do mês e escreva o nome com letra maiúscula.","example":{"en":"My birthday is in January.","pt":"Meu aniversário é em janeiro."},
      "items": [
        {"t":"fill","pre":"I travel in","post":".","answer":"February","pt":"Eu viajo em fevereiro.","options":["January","February","March"]},
        {"t":"fill","pre":"I start in","post":".","answer":"March","pt":"Eu começo em março.","options":["January","February","March"]},
        {"t":"fill","pre":"We travel in","post":".","answer":"January","pt":"Nós viajamos em janeiro.","options":["January","February","March"]},
        {"t":"fill","pre":"My birthday is in","post":".","answer":"February","pt":"Meu aniversário é em fevereiro.","options":["January","February","March"]},
        {"t":"fill","pre":"We start in","post":".","answer":"March","pt":"Nós começamos em março.","options":["January","February","March"]}
      ]
    },

    {"id":"meses2","level":4,"icon":"📆","kind":"phrases","title":"As estações","tip":"Use in the antes das estações praticadas aqui.","example":{"en":"It is hot in the summer.","pt":"Faz calor no verão."},
      "items": [
        {"t":"fill","pre":"It is cold in the","post":".","answer":"winter","pt":"Faz frio no inverno.","options":["summer","winter","spring","autumn"]},
        {"t":"fill","pre":"I travel in the","post":".","answer":"spring","pt":"Eu viajo na primavera.","options":["summer","winter","spring","autumn"]},
        {"t":"fill","pre":"I travel in the","post":".","answer":"autumn","pt":"Eu viajo no outono.","options":["summer","winter","spring","autumn"]},
        {"t":"fill","pre":"We work in the","post":".","answer":"summer","pt":"Nós trabalhamos no verão.","options":["summer","winter","spring","autumn"]},
        {"t":"fill","pre":"We study in the","post":".","answer":"winter","pt":"Nós estudamos no inverno.","options":["summer","winter","spring","autumn"]}
      ]
    },

    {"id":"horas","level":4,"icon":"🕐","kind":"phrases","title":"A que horas?","tip":"Use at para indicar o horário. Seven é sete e o’clock marca a hora cheia.","example":{"en":"I get up at seven.","pt":"Eu me levanto às sete."},
      "items": [
        {"t":"fill","pre":"I start","post":"eight.","answer":"at","pt":"Eu começo às oito.","options":["at","in","on"]},
        {"t":"fill","pre":"I eat","post":"twelve.","answer":"at","pt":"Eu como ao meio-dia.","options":["at","in","on"]},
        {"t":"fill","pre":"I work","post":"Monday.","answer":"on","pt":"Eu trabalho na segunda-feira.","options":["at","in","on"]},
        {"t":"fill","pre":"I travel","post":"March.","answer":"in","pt":"Eu viajo em março.","options":["at","in","on"]},
        {"t":"fill","pre":"I get home","post":"six.","answer":"at","pt":"Eu chego em casa às seis.","options":["at","in","on"]}
      ]
    },

    {"id":"clima","level":4,"icon":"🌦️","kind":"phrases","title":"Como está o tempo?","tip":"Use It is para falar do tempo. Hot quer dizer quente e cold quer dizer frio.","example":{"en":"It is hot today.","pt":"Faz calor hoje."},
      "items": [
        {"t":"fill","pre":"It is","post":"today.","answer":"cold","pt":"Faz frio hoje.","options":["hot","cold","sunny","cloudy"]},
        {"t":"fill","pre":"It is","post":"today.","answer":"sunny","pt":"Hoje está ensolarado.","options":["hot","cold","sunny","cloudy"]},
        {"t":"fill","pre":"It is","post":"today.","answer":"cloudy","pt":"Hoje está nublado.","options":["hot","cold","sunny","cloudy"]},
        {"t":"fill","pre":"It is","post":"here.","answer":"hot","pt":"Faz calor aqui.","options":["hot","cold","sunny","cloudy"]},
        {"t":"fill","pre":"It is","post":"here.","answer":"cold","pt":"Faz frio aqui.","options":["hot","cold","sunny","cloudy"]}
      ]
    },

    {"id":"acoes","level":4,"icon":"🏃","kind":"phrases","title":"Meu dia em ações","tip":"Get up é se levantar, work é trabalhar e study é estudar.","example":{"en":"I get up at seven.","pt":"Eu me levanto às sete."},
      "items": [
        {"t":"fill","pre":"I","post":"at home.","answer":"work","pt":"Eu trabalho em casa.","options":["get up","work","study"]},
        {"t":"fill","pre":"I","post":"at night.","answer":"study","pt":"Eu estudo à noite.","options":["get up","work","study"]},
        {"t":"fill","pre":"I","post":"at six.","answer":"get up","pt":"Eu me levanto às seis.","options":["get up","work","study"]},
        {"t":"fill","pre":"I","post":"on Friday.","answer":"study","pt":"Eu estudo na sexta-feira.","options":["get up","work","study"]},
        {"t":"fill","pre":"I","post":"on Tuesday.","answer":"work","pt":"Eu trabalho na terça-feira.","options":["get up","work","study"]}
      ]
    },

    {"id":"rotina","level":4,"icon":"⏰","kind":"phrases","title":"Manhã, tarde e noite","tip":"Use in the morning para de manhã, in the afternoon para à tarde e at night para à noite.","example":{"en":"I drink coffee in the morning.","pt":"Eu tomo café de manhã."},
      "items": [
        {"t":"fill","pre":"I work","post":".","answer":"in the afternoon","pt":"Eu trabalho à tarde.","options":["in the morning","in the afternoon","at night"]},
        {"t":"fill","pre":"I study","post":".","answer":"at night","pt":"Eu estudo à noite.","options":["in the morning","in the afternoon","at night"]},
        {"t":"fill","pre":"I read","post":".","answer":"in the morning","pt":"Eu leio de manhã.","options":["in the morning","in the afternoon","at night"]},
        {"t":"fill","pre":"I drink water","post":".","answer":"in the afternoon","pt":"Eu bebo água à tarde.","options":["in the morning","in the afternoon","at night"]},
        {"t":"fill","pre":"I eat rice","post":".","answer":"at night","pt":"Eu como arroz à noite.","options":["in the morning","in the afternoon","at night"]}
      ]
    },

    {"id":"dias-d","level":4,"icon":"✍️","kind":"phrases","title":"Revise on, in e at","tip":"Para os exemplos desta lição, use on com dias, in com meses e at com horários.","example":{"en":"I work on Friday.","pt":"Eu trabalho na sexta-feira."},
      "items": [
        {"t":"fill","pre":"I study","post":"eight.","answer":"at","pt":"Eu estudo às oito.","options":["on","in","at"]},
        {"t":"fill","pre":"I travel","post":"March.","answer":"in","pt":"Eu viajo em março.","options":["on","in","at"]},
        {"t":"fill","pre":"I work","post":"Monday.","answer":"on","pt":"Eu trabalho na segunda-feira.","mode":"type"},
        {"t":"fill","pre":"I start","post":"seven.","answer":"at","pt":"Eu começo às sete.","mode":"type"},
        {"t":"fill","pre":"I travel","post":"January.","answer":"in","pt":"Eu viajo em janeiro.","mode":"type"}
      ]
    },

    {"id":"clima-f","level":4,"icon":"☔","kind":"phrases","title":"Frio ou calor","tip":"Pense em hot para calor e cold para frio. Use a dica se travar.","example":{"en":"It is cold here.","pt":"Faz frio aqui."},
      "items": [
        {"t":"fill","pre":"It is","post":"in the summer.","answer":"hot","pt":"Faz calor no verão.","options":["hot","cold"]},
        {"t":"fill","pre":"It is","post":"in the winter.","answer":"cold","pt":"Faz frio no inverno.","options":["hot","cold"]},
        {"t":"fill","pre":"It is","post":"here.","answer":"hot","pt":"Faz calor aqui.","mode":"type"},
        {"t":"fill","pre":"It is","post":"today.","answer":"cold","pt":"Faz frio hoje.","mode":"type"},
        {"t":"fill","pre":"It is","post":"today.","answer":"hot","pt":"Faz calor hoje.","mode":"type"}
      ]
    },

    {"id":"montar4","level":4,"icon":"🧩","kind":"phrases","title":"Conte como é seu dia","tip":"Monte frases com as ações e os horários que você praticou.","example":{"en":"I get up at seven.","pt":"Eu me levanto às sete."},
      "items": [
        {"t":"order","words":["I","drink","coffee","in","the","morning."],"pt":"Eu tomo café de manhã."},
        {"t":"order","words":["I","work","at","home."],"pt":"Eu trabalho em casa."},
        {"t":"order","words":["I","study","at","night."],"pt":"Eu estudo à noite."},
        {"t":"order","words":["I","work","on","Friday."],"pt":"Eu trabalho na sexta-feira.","alts":["on Friday I work."]},
        {"t":"order","words":["It","is","sunny","today."],"pt":"Hoje está ensolarado."}
      ]
    },

    {"id":"wh","level":5,"icon":"❓","kind":"phrases","title":"O quê, onde e quem","tip":"Use what para o que, where para onde e who para quem.","example":{"en":"Where is my book?","pt":"Onde está o meu livro?"},
      "items": [
        {"t":"fill","pre":"","post":"is this?","answer":"What","pt":"O que é isto?","options":["What","Where","Who"]},
        {"t":"fill","pre":"","post":"is she?","answer":"Who","pt":"Quem é ela?","options":["What","Where","Who"]},
        {"t":"fill","pre":"","post":"is your bag?","answer":"Where","pt":"Onde está a sua bolsa?","options":["What","Where","Who"]},
        {"t":"fill","pre":"","post":"is your name?","answer":"What","pt":"Qual é o seu nome?","options":["What","Where","Who"]},
        {"t":"fill","pre":"","post":"is he?","answer":"Who","pt":"Quem é ele?","options":["What","Where","Who"]}
      ]
    },

    {"id":"isare","level":5,"icon":"🙋","kind":"phrases","title":"Pergunte com is ou are","tip":"Traga is ou are para o começo da pergunta. Use are com you e is com he ou she.","example":{"en":"Are you at home?","pt":"Você está em casa?"},
      "items": [
        {"t":"fill","pre":"","post":"she happy?","answer":"Is","pt":"Ela está feliz?","options":["Is","Are"]},
        {"t":"fill","pre":"","post":"you here?","answer":"Are","pt":"Você está aqui?","options":["Is","Are"]},
        {"t":"fill","pre":"","post":"he at home?","answer":"Is","pt":"Ele está em casa?","options":["Is","Are"]},
        {"t":"fill","pre":"","post":"you happy?","answer":"Are","pt":"Você está feliz?","options":["Is","Are"]},
        {"t":"fill","pre":"","post":"she here?","answer":"Is","pt":"Ela está aqui?","options":["Is","Are"]}
      ]
    },

    {"id":"dodoes","level":5,"icon":"💬","kind":"phrases","title":"Pergunte com do ou does","tip":"Comece com do para you ou does para he e she. Depois, use o verbo na forma básica.","example":{"en":"Do you like coffee?","pt":"Você gosta de café?"},
      "items": [
        {"t":"fill","pre":"","post":"she like pizza?","answer":"Does","pt":"Ela gosta de pizza?","options":["Do","Does"]},
        {"t":"fill","pre":"","post":"you have a bike?","answer":"Do","pt":"Você tem uma bicicleta?","options":["Do","Does"]},
        {"t":"fill","pre":"","post":"he have a dog?","answer":"Does","pt":"Ele tem um cachorro?","options":["Do","Does"]},
        {"t":"fill","pre":"","post":"you work at home?","answer":"Do","pt":"Você trabalha em casa?","options":["Do","Does"]},
        {"t":"fill","pre":"","post":"she study at night?","answer":"Does","pt":"Ela estuda à noite?","options":["Do","Does"]}
      ]
    },

    {"id":"can","level":5,"icon":"💪","kind":"phrases","title":"Você consegue?","tip":"Comece a pergunta com Can e escreva o verbo principal sem to.","example":{"en":"Can you help?","pt":"Você pode ajudar?"},
      "items": [
        {"t":"fill","pre":"","post":"you swim?","answer":"Can","pt":"Você sabe nadar?","options":["Can","Do","Does"]},
        {"t":"fill","pre":"","post":"you swim?","answer":"Do","pt":"Você nada?","options":["Can","Do","Does"]},
        {"t":"fill","pre":"","post":"she read?","answer":"Can","pt":"Ela sabe ler?","options":["Can","Do","Does"]},
        {"t":"fill","pre":"","post":"she read at night?","answer":"Does","pt":"Ela lê à noite?","options":["Can","Do","Does"]},
        {"t":"fill","pre":"","post":"he come?","answer":"Can","pt":"Ele pode vir?","options":["Can","Do","Does"]}
      ]
    },

    {"id":"short","level":5,"icon":"👍","kind":"phrases","title":"Sim e não","tip":"Na resposta curta, use o verbo que abriu a pergunta. Para Are you?, responda com I am.","example":{"en":"Do you like tea? Yes, I do.","pt":"Você gosta de chá? Sim, gosto."},
      "items": [
        {"t":"fill","pre":"Are you at home? Yes, I","post":".","answer":"am","pt":"Você está em casa? Sim, estou.","options":["do","am","can"]},
        {"t":"fill","pre":"Can you swim? Yes, I","post":".","answer":"can","pt":"Você sabe nadar? Sim, sei.","options":["do","am","can"]},
        {"t":"fill","pre":"Do you work here? Yes, I","post":".","answer":"do","pt":"Você trabalha aqui? Sim, trabalho.","options":["do","am","can"]},
        {"t":"fill","pre":"Can you help? Yes, I","post":".","answer":"can","pt":"Você pode ajudar? Sim, posso.","options":["do","am","can"]},
        {"t":"fill","pre":"Are you happy? Yes, I","post":".","answer":"am","pt":"Você está feliz? Sim, estou.","options":["do","am","can"]}
      ]
    },

    {"id":"familia","level":5,"icon":"👪","kind":"phrases","title":"Fale da sua família","tip":"Brother é irmão, sister é irmã e father é pai.","example":{"en":"Is he your brother?","pt":"Ele é seu irmão?"},
      "items": [
        {"t":"fill","pre":"Is she your","post":"?","answer":"sister","pt":"Ela é sua irmã?","options":["brother","sister","father","mother"]},
        {"t":"fill","pre":"Where is your","post":"?","answer":"father","pt":"Onde está o seu pai?","options":["brother","sister","father","mother"]},
        {"t":"fill","pre":"Is she your","post":"?","answer":"mother","pt":"Ela é sua mãe?","options":["brother","sister","father","mother"]},
        {"t":"fill","pre":"Where is your","post":"?","answer":"sister","pt":"Onde está a sua irmã?","options":["brother","sister","father","mother"]},
        {"t":"fill","pre":"Is he your","post":"?","answer":"father","pt":"Ele é seu pai?","options":["brother","sister","father","mother"]}
      ]
    },

    {"id":"howmany","level":5,"icon":"🔢","kind":"phrases","title":"Quanto ou quantos?","tip":"Use how many para o que você conta e how much para quantidades como água.","example":{"en":"How many books do you have?","pt":"Quantos livros você tem?"},
      "items": [
        {"t":"fill","pre":"How","post":"water do you drink?","answer":"much","pt":"Quanta água você bebe?","options":["many","much"]},
        {"t":"fill","pre":"How","post":"cats do you have?","answer":"many","pt":"Quantos gatos você tem?","options":["many","much"]},
        {"t":"fill","pre":"How","post":"milk do you drink?","answer":"much","pt":"Quanto leite você bebe?","options":["many","much"]},
        {"t":"fill","pre":"How","post":"apples do you eat?","answer":"many","pt":"Quantas maçãs você come?","options":["many","much"]},
        {"t":"fill","pre":"How","post":"coffee do you drink?","answer":"much","pt":"Quanto café você bebe?","options":["many","much"]}
      ]
    },

    {"id":"perg-d","level":5,"icon":"✏️","kind":"phrases","title":"Complete a pergunta","tip":"Use what para o que, where para onde e who para quem.","example":{"en":"Where is your phone?","pt":"Onde está o seu celular?"},
      "items": [
        {"t":"fill","pre":"","post":"is that?","answer":"What","pt":"O que é aquilo?","options":["What","Where","Who"]},
        {"t":"fill","pre":"","post":"is he?","answer":"Who","pt":"Quem é ele?","options":["What","Where","Who"]},
        {"t":"fill","pre":"","post":"is your book?","answer":"Where","pt":"Onde está o seu livro?","mode":"type"},
        {"t":"fill","pre":"","post":"is your name?","answer":"What","pt":"Qual é o seu nome?","mode":"type"},
        {"t":"fill","pre":"","post":"is she?","answer":"Who","pt":"Quem é ela?","mode":"type"}
      ]
    },

    {"id":"montar5","level":5,"icon":"🧩","kind":"phrases","title":"Monte perguntas curtas","tip":"Comece pelo verbo que abre a pergunta ou pela palavra que pede a informação.","example":{"en":"Do you like milk?","pt":"Você gosta de leite?"},
      "items": [
        {"t":"order","words":["Are","you","at","home?"],"pt":"Você está em casa?"},
        {"t":"order","words":["What","is","this?"],"pt":"O que é isto?"},
        {"t":"order","words":["Can","you","help?"],"pt":"Você pode ajudar?"},
        {"t":"order","words":["Does","she","like","coffee?"],"pt":"Ela gosta de café?"},
        {"t":"order","words":["Where","is","my","key?"],"pt":"Onde está a minha chave?"}
      ]
    },

    {"id":"montar5b","level":5,"icon":"🧠","kind":"phrases","title":"Pergunte sobre o dia a dia","tip":"Quando a pergunta começa com where ou how many, o restante também segue a ordem de pergunta.","example":{"en":"Where do you work?","pt":"Onde você trabalha?"},
      "items": [
        {"t":"order","words":["How","many","books","do","you","have?"],"pt":"Quantos livros você tem?"},
        {"t":"order","words":["Where","does","she","study?"],"pt":"Onde ela estuda?"},
        {"t":"order","words":["Is","he","your","brother?"],"pt":"Ele é seu irmão?"},
        {"t":"order","words":["Do","you","work","on","Friday?"],"pt":"Você trabalha na sexta-feira?"},
        {"t":"order","words":["How","much","water","do","you","drink?"],"pt":"Quanta água você bebe?"}
      ]
    },

    {"id":"waswere","level":6,"icon":"⏪","kind":"phrases","title":"Estava ou estavam","tip":"Was é o passado de am ou is. Use were com you, we e they.","example":{"en":"I was at home.","pt":"Eu estava em casa."},
      "items": [
        {"t":"fill","pre":"She","post":"here.","answer":"was","pt":"Ela estava aqui.","options":["was","were"]},
        {"t":"fill","pre":"You","post":"right.","answer":"were","pt":"Você estava certo.","options":["was","were"]},
        {"t":"fill","pre":"We","post":"tired.","answer":"were","pt":"Nós estávamos cansados.","options":["was","were"]},
        {"t":"fill","pre":"He","post":"happy.","answer":"was","pt":"Ele estava feliz.","options":["was","were"]},
        {"t":"fill","pre":"They","post":"at home.","answer":"were","pt":"Eles estavam em casa.","options":["was","were"]}
      ]
    },

    {"id":"regular","level":6,"icon":"📜","kind":"phrases","title":"Passado com -ed","tip":"Muitos verbos ganham -ed no passado. Work vira worked e play vira played.","example":{"en":"I worked yesterday.","pt":"Eu trabalhei ontem."},
      "items": [
        {"t":"fill","pre":"I","post":"soccer yesterday.","answer":"played","pt":"Eu joguei futebol ontem.","options":["played","play"]},
        {"t":"fill","pre":"She","post":"TV yesterday.","answer":"watched","pt":"Ela assistiu à TV ontem.","options":["watched","watch"]},
        {"t":"fill","pre":"We","post":"yesterday.","answer":"walked","pt":"Nós caminhamos ontem.","options":["walked","walk"]},
        {"t":"fill","pre":"I","post":"on Monday.","answer":"worked","pt":"Eu trabalhei na segunda-feira.","options":["worked","work"]},
        {"t":"fill","pre":"They","post":"last night.","answer":"cooked","pt":"Eles cozinharam ontem à noite.","options":["cooked","cook"]}
      ]
    },

    {"id":"irr1","level":6,"icon":"🔀","kind":"phrases","title":"Fui, comi e bebi","tip":"Alguns verbos mudam de forma no passado. Go vira went, eat vira ate e drink vira drank.","example":{"en":"I went home yesterday.","pt":"Eu fui para casa ontem."},
      "items": [
        {"t":"fill","pre":"I","post":"rice yesterday.","answer":"ate","pt":"Eu comi arroz ontem.","options":["went","ate","drank"]},
        {"t":"fill","pre":"We","post":"milk yesterday.","answer":"drank","pt":"Nós bebemos leite ontem.","options":["went","ate","drank"]},
        {"t":"fill","pre":"I","post":"to work.","answer":"went","pt":"Eu fui trabalhar.","options":["went","ate","drank"]},
        {"t":"fill","pre":"She","post":"a banana.","answer":"ate","pt":"Ela comeu uma banana.","options":["went","ate","drank"]},
        {"t":"fill","pre":"He","post":"water.","answer":"drank","pt":"Ele bebeu água.","options":["went","ate","drank"]}
      ]
    },

    {"id":"irr2","level":6,"icon":"🔁","kind":"phrases","title":"Tive, vi e comprei","tip":"No passado, have vira had, see vira saw e buy vira bought.","example":{"en":"I saw a bird.","pt":"Eu vi um pássaro."},
      "items": [
        {"t":"fill","pre":"She","post":"a book.","answer":"bought","pt":"Ela comprou um livro.","options":["had","saw","bought"]},
        {"t":"fill","pre":"I","post":"a bike.","answer":"had","pt":"Eu tinha uma bicicleta.","options":["had","saw","bought"]},
        {"t":"fill","pre":"We","post":"a dog.","answer":"saw","pt":"Nós vimos um cachorro.","options":["had","saw","bought"]},
        {"t":"fill","pre":"He","post":"a bag.","answer":"bought","pt":"Ele comprou uma bolsa.","options":["had","saw","bought"]},
        {"t":"fill","pre":"They","post":"a car.","answer":"had","pt":"Eles tinham um carro.","options":["had","saw","bought"]}
      ]
    },

    {"id":"pas-d","level":6,"icon":"✏️","kind":"phrases","title":"Complete no passado","tip":"Relembre os pares go e went, eat e ate, drink e drank.","example":{"en":"She ate an apple.","pt":"Ela comeu uma maçã."},
      "items": [
        {"t":"fill","pre":"We","post":"home.","answer":"went","pt":"Nós fomos para casa.","options":["went","ate","drank"]},
        {"t":"fill","pre":"He","post":"milk.","answer":"drank","pt":"Ele bebeu leite.","options":["went","ate","drank"]},
        {"t":"fill","pre":"I","post":"bread.","answer":"ate","pt":"Eu comi pão.","mode":"type"},
        {"t":"fill","pre":"We","post":"water.","answer":"drank","pt":"Nós bebemos água.","mode":"type"},
        {"t":"fill","pre":"She","post":"to work.","answer":"went","pt":"Ela foi trabalhar.","mode":"type"}
      ]
    },

    {"id":"did","level":6,"icon":"❓","kind":"phrases","title":"Pergunte sobre ontem","tip":"Use did no início da pergunta e a forma básica do outro verbo.","example":{"en":"Did you work yesterday?","pt":"Você trabalhou ontem?"},
      "items": [
        {"t":"fill","pre":"Did she","post":"home?","answer":"go","pt":"Ela foi para casa?","options":["go","went"]},
        {"t":"fill","pre":"Did you","post":"pizza?","answer":"eat","pt":"Você comeu pizza?","options":["eat","ate"]},
        {"t":"fill","pre":"Did he","post":"a book?","answer":"buy","pt":"Ele comprou um livro?","options":["buy","bought"]},
        {"t":"fill","pre":"Did you","post":"the bus?","answer":"see","pt":"Você viu o ônibus?","options":["see","saw"]},
        {"t":"fill","pre":"Did they","post":"water?","answer":"drink","pt":"Eles beberam água?","options":["drink","drank"]}
      ]
    },

    {"id":"neg","level":6,"icon":"🚫","kind":"phrases","title":"O que eu não fiz","tip":"Use didn't seguido da forma básica do verbo para negar uma ação no passado.","example":{"en":"I didn't work yesterday.","pt":"Eu não trabalhei ontem."},
      "items": [
        {"t":"fill","pre":"She didn't","post":"home.","answer":"go","pt":"Ela não foi para casa.","options":["go","went"]},
        {"t":"fill","pre":"I didn't","post":"bread.","answer":"eat","pt":"Eu não comi pão.","options":["eat","ate"]},
        {"t":"fill","pre":"We didn't","post":"the bus.","answer":"see","pt":"Nós não vimos o ônibus.","options":["see","saw"]},
        {"t":"fill","pre":"He didn't","post":"a bike.","answer":"buy","pt":"Ele não comprou uma bicicleta.","options":["buy","bought"]},
        {"t":"fill","pre":"They didn't","post":"soccer.","answer":"play","pt":"Eles não jogaram futebol.","options":["play","played"]}
      ]
    },

    {"id":"ago","level":6,"icon":"🕰️","kind":"phrases","title":"Ontem e há dois dias","tip":"Yesterday é ontem. Em two days ago, ago vem depois da quantidade de tempo.","example":{"en":"I worked yesterday.","pt":"Eu trabalhei ontem."},
      "items": [
        {"t":"fill","pre":"She left","post":".","answer":"two days ago","pt":"Ela saiu há dois dias.","options":["yesterday","two days ago","last week"]},
        {"t":"fill","pre":"I bought a bike","post":".","answer":"last week","pt":"Eu comprei uma bicicleta na semana passada.","options":["yesterday","two days ago","last week"]},
        {"t":"fill","pre":"We cooked","post":".","answer":"yesterday","pt":"Nós cozinhamos ontem.","options":["yesterday","two days ago","last week"]},
        {"t":"fill","pre":"They moved","post":".","answer":"two days ago","pt":"Eles se mudaram há dois dias.","options":["yesterday","two days ago","last week"]},
        {"t":"fill","pre":"He played soccer","post":".","answer":"last week","pt":"Ele jogou futebol na semana passada.","options":["yesterday","two days ago","last week"]}
      ]
    },

    {"id":"montar6","level":6,"icon":"🧩","kind":"phrases","title":"Conte o que passou","tip":"As frases afirmativas trazem o verbo no passado. Nas perguntas, did marca o tempo.","example":{"en":"I worked yesterday.","pt":"Eu trabalhei ontem."},
      "items": [
        {"t":"order","words":["We","went","home."],"pt":"Nós fomos para casa."},
        {"t":"order","words":["She","bought","a","book."],"pt":"Ela comprou um livro."},
        {"t":"order","words":["Did","you","eat","pizza?"],"pt":"Você comeu pizza?"},
        {"t":"order","words":["He","didn't","go","home."],"pt":"Ele não foi para casa."},
        {"t":"order","words":["I","saw","a","bird","yesterday."],"pt":"Eu vi um pássaro ontem.","alts":["yesterday I saw a bird."]}
      ]
    },

    {"id":"montar6b","level":6,"icon":"🧠","kind":"phrases","title":"O que aconteceu?","tip":"Junte ações e tempos que você já praticou para contar o que aconteceu.","example":{"en":"We walked to the park.","pt":"Nós fomos a pé até o parque."},
      "items": [
        {"t":"order","words":["I","watched","TV","last","night."],"pt":"Eu assisti à TV ontem à noite.","alts":["last night I watched TV."]},
        {"t":"order","words":["They","worked","last","week."],"pt":"Eles trabalharam na semana passada.","alts":["last week They worked."]},
        {"t":"order","words":["Did","she","see","the","dog?"],"pt":"Ela viu o cachorro?"},
        {"t":"order","words":["I","didn't","buy","the","bag."],"pt":"Eu não comprei a bolsa."},
        {"t":"order","words":["We","drank","coffee","at","home."],"pt":"Nós tomamos café em casa."}
      ]
    },

    {"id":"cidade","level":7,"icon":"🏙️","kind":"phrases","title":"Lugares na cidade","tip":"Use Where is the…? para perguntar onde fica um lugar.","example":{"en":"Where is the park?","pt":"Onde fica o parque?"},
      "items": [
        {"t":"fill","pre":"Where is the","post":"?","answer":"bank","pt":"Onde fica o banco?","options":["park","bank","station"]},
        {"t":"fill","pre":"Where is the","post":"?","answer":"station","pt":"Onde fica a estação?","options":["park","bank","station"]},
        {"t":"fill","pre":"Is the","post":"near here?","answer":"park","pt":"O parque fica perto daqui?","options":["park","bank","station"]},
        {"t":"fill","pre":"Is the","post":"near here?","answer":"bank","pt":"O banco fica perto daqui?","options":["park","bank","station"]},
        {"t":"fill","pre":"Is the","post":"open?","answer":"station","pt":"A estação está aberta?","options":["park","bank","station"]}
      ]
    },

    {"id":"viagem","level":7,"icon":"🧳","kind":"phrases","title":"Na hora de viajar","tip":"Ticket é passagem. Passport é passaporte. Airport é aeroporto.","example":{"en":"I have a ticket.","pt":"Eu tenho uma passagem."},
      "items": [
        {"t":"fill","pre":"I have my","post":".","answer":"passport","pt":"Eu estou com o meu passaporte.","options":["ticket","passport","airport"]},
        {"t":"fill","pre":"Where is the","post":"?","answer":"airport","pt":"Onde fica o aeroporto?","options":["ticket","passport","airport"]},
        {"t":"fill","pre":"I need a","post":".","answer":"ticket","pt":"Eu preciso de uma passagem.","options":["ticket","passport","airport"]},
        {"t":"fill","pre":"Here is my","post":".","answer":"passport","pt":"Aqui está o meu passaporte.","options":["ticket","passport","airport"]},
        {"t":"fill","pre":"I am at the","post":".","answer":"airport","pt":"Eu estou no aeroporto.","options":["ticket","passport","airport"]}
      ]
    },

    {"id":"rest","level":7,"icon":"🍽️","kind":"phrases","title":"No restaurante","tip":"Menu é cardápio e table é mesa. Em restaurantes, the bill é a conta.","example":{"en":"A table for two, please.","pt":"Uma mesa para duas pessoas, por favor."},
      "items": [
        {"t":"fill","pre":"Can I see the","post":"?","answer":"menu","pt":"Posso ver o cardápio?","options":["menu","table","bill"]},
        {"t":"fill","pre":"Can I have the","post":"?","answer":"bill","pt":"Pode trazer a conta?","options":["menu","table","bill"]},
        {"t":"fill","pre":"I need a","post":"for three.","answer":"table","pt":"Eu preciso de uma mesa para três pessoas.","options":["menu","table","bill"]},
        {"t":"fill","pre":"Here is the","post":".","answer":"menu","pt":"Aqui está o cardápio.","options":["menu","table","bill"]},
        {"t":"fill","pre":"The","post":", please.","answer":"bill","pt":"A conta, por favor.","options":["menu","table","bill"]}
      ]
    },

    {"id":"dir","level":7,"icon":"🧭","kind":"phrases","title":"Vire à esquerda ou à direita","tip":"Turn left é vire à esquerda. Turn right é vire à direita. Go straight é siga em frente.","example":{"en":"Turn left here.","pt":"Vire à esquerda aqui."},
      "items": [
        {"t":"fill","pre":"Turn","post":"here.","answer":"right","pt":"Vire à direita aqui.","options":["right","left"]},
        {"t":"fill","pre":"Go","post":".","answer":"straight","pt":"Siga em frente.","options":["straight","left","right"]},
        {"t":"fill","pre":"Turn","post":"at the bank.","answer":"left","pt":"Vire à esquerda no banco.","options":["left","right"]},
        {"t":"fill","pre":"Turn","post":"at the park.","answer":"right","pt":"Vire à direita no parque.","options":["right","left"]},
        {"t":"fill","pre":"Go","post":"past the bank.","answer":"straight","pt":"Continue em frente depois do banco.","options":["straight","left","right"]}
      ]
    },

    {"id":"compras","level":7,"icon":"🛍️","kind":"phrases","title":"Quanto custa?","tip":"Comece com How much para perguntar o preço. This é este aqui e that é aquele ali.","example":{"en":"How much is this?","pt":"Quanto custa isto aqui?"},
      "items": [
        {"t":"fill","pre":"How much is","post":"?","answer":"that","pt":"Quanto custa aquilo ali?","options":["that","this"]},
        {"t":"fill","pre":"Do you have a","post":"bag?","answer":"blue","pt":"Você tem uma bolsa azul?","options":["blue","red","green"]},
        {"t":"fill","pre":"How","post":"is this shirt?","answer":"much","pt":"Quanto custa esta camiseta?","options":["much","many"]},
        {"t":"fill","pre":"I need a","post":"bag.","answer":"small","pt":"Eu preciso de uma bolsa pequena.","options":["small","large"]},
        {"t":"fill","pre":"I need a","post":"shirt.","answer":"large","pt":"Eu preciso de uma camiseta grande.","options":["large","small"]}
      ]
    },

    {"id":"pedir","level":7,"icon":"🍰","kind":"phrases","title":"Faça um pedido","tip":"I'd like quer dizer eu gostaria. Termine com please para acrescentar por favor.","example":{"en":"I'd like water, please.","pt":"Eu gostaria de água, por favor."},
      "items": [
        {"t":"fill","pre":"I'd like","post":", please.","answer":"coffee","pt":"Eu gostaria de café, por favor.","options":["water","coffee","tea"]},
        {"t":"fill","pre":"I'd like","post":", please.","answer":"tea","pt":"Eu gostaria de chá, por favor.","options":["water","coffee","tea"]},
        {"t":"fill","pre":"Can I have some","post":"?","answer":"water","pt":"Pode trazer um pouco de água?","options":["water","coffee","tea"]},
        {"t":"fill","pre":"Can I have some","post":"?","answer":"tea","pt":"Pode trazer um pouco de chá?","options":["water","coffee","tea"]},
        {"t":"fill","pre":"Can I have some","post":"?","answer":"coffee","pt":"Pode trazer um pouco de café?","options":["water","coffee","tea"]}
      ]
    },

    {"id":"lugares-d","level":7,"icon":"✏️","kind":"phrases","title":"Encontre o lugar","tip":"Pratique os nomes park, bank e station em frases que você já viu.","example":{"en":"Where is the bank?","pt":"Onde fica o banco?"},
      "items": [
        {"t":"fill","pre":"Is the","post":"open?","answer":"station","pt":"A estação está aberta?","options":["park","bank","station"]},
        {"t":"fill","pre":"Is the","post":"near here?","answer":"park","pt":"O parque fica perto daqui?","options":["park","bank","station"]},
        {"t":"fill","pre":"Where is the","post":"?","answer":"park","pt":"Onde fica o parque?","mode":"type"},
        {"t":"fill","pre":"Is the","post":"open?","answer":"bank","pt":"O banco está aberto?","mode":"type"},
        {"t":"fill","pre":"Where is the","post":"?","answer":"station","pt":"Onde fica a estação?","mode":"type"}
      ]
    },

    {"id":"viajar-d","level":7,"icon":"🛂","kind":"phrases","title":"Peça ajuda na viagem","tip":"Ticket é passagem e passport é passaporte. Para perguntar o lugar, use where.","example":{"en":"Where is my ticket?","pt":"Onde está a minha passagem?"},
      "items": [
        {"t":"fill","pre":"","post":"is my passport?","answer":"Where","pt":"Onde está o meu passaporte?","options":["Where","What"]},
        {"t":"fill","pre":"","post":"is this?","answer":"What","pt":"O que é isto?","options":["Where","What"]},
        {"t":"fill","pre":"","post":"is the airport?","answer":"Where","pt":"Onde fica o aeroporto?","mode":"type"},
        {"t":"fill","pre":"","post":"is the station?","answer":"Where","pt":"Onde fica a estação?","mode":"type"},
        {"t":"fill","pre":"","post":"is your name?","answer":"What","pt":"Qual é o seu nome?","mode":"type"}
      ]
    },

    {"id":"montar7","level":7,"icon":"🧩","kind":"phrases","title":"Na rua e no aeroporto","tip":"Leia a tradução inteira antes de montar o pedido ou a pergunta.","example":{"en":"Where is the station?","pt":"Onde fica a estação?"},
      "items": [
        {"t":"order","words":["Turn","left","at","the","bank."],"pt":"Vire à esquerda no banco."},
        {"t":"order","words":["Can","you","help","me?"],"pt":"Você pode me ajudar?"},
        {"t":"order","words":["I","need","a","ticket."],"pt":"Eu preciso de uma passagem."},
        {"t":"order","words":["Here","is","my","passport."],"pt":"Aqui está o meu passaporte."},
        {"t":"order","words":["How","much","is","this","ticket?"],"pt":"Quanto custa esta passagem?"}
      ]
    },

    {"id":"montar7b","level":7,"icon":"🧠","kind":"phrases","title":"Da mesa à conta","tip":"Pratique a chegada, o pedido e a hora de pagar.","example":{"en":"A table for two, please.","pt":"Uma mesa para duas pessoas, por favor."},
      "items": [
        {"t":"order","words":["Can","I","see","the","menu?"],"pt":"Posso ver o cardápio?"},
        {"t":"order","words":["I'd","like","water,","please."],"pt":"Eu gostaria de água, por favor."},
        {"t":"order","words":["Can","I","have","some","coffee?"],"pt":"Pode trazer um pouco de café?"},
        {"t":"order","words":["I'd","like","some","bread,","please."],"pt":"Eu gostaria de um pouco de pão, por favor."},
        {"t":"order","words":["Can","I","have","the","bill?"],"pt":"Pode trazer a conta?"}
      ]
    },

    {"id":"will","level":8,"icon":"🔮","kind":"phrases","title":"Use will para falar do futuro","tip":"Depois de will, use o verbo na forma básica.","example":{"en":"I will call you.","pt":"Eu vou ligar para você."},
      "items": [
        {"t":"fill","pre":"I will","post":"you.","answer":"help","pt":"Eu vou ajudar você.","options":["call","go","help"]},
        {"t":"fill","pre":"I will","post":"home.","answer":"go","pt":"Eu vou para casa.","options":["call","go","help"]},
        {"t":"fill","pre":"She will","post":"me.","answer":"call","pt":"Ela vai me ligar.","options":["call","go","help"]},
        {"t":"fill","pre":"We will","post":"you.","answer":"help","pt":"Nós vamos ajudar você.","options":["call","go","help"]},
        {"t":"fill","pre":"They will","post":"to the park.","answer":"go","pt":"Eles vão ao parque.","options":["call","go","help"]}
      ]
    },

    {"id":"goingto","level":8,"icon":"🚀","kind":"phrases","title":"Conte o que você planeja fazer","tip":"Use am, is ou are antes de going to.","example":{"en":"I am going to study.","pt":"Eu vou estudar."},
      "items": [
        {"t":"fill","pre":"She","post":"going to travel.","answer":"is","pt":"Ela vai viajar.","options":["am","is","are"]},
        {"t":"fill","pre":"We","post":"going to cook.","answer":"are","pt":"Nós vamos cozinhar.","options":["am","is","are"]},
        {"t":"fill","pre":"He","post":"going to work.","answer":"is","pt":"Ele vai trabalhar.","options":["am","is","are"]},
        {"t":"fill","pre":"They","post":"going to play.","answer":"are","pt":"Eles vão jogar.","options":["am","is","are"]},
        {"t":"fill","pre":"I","post":"going to read.","answer":"am","pt":"Eu vou ler.","options":["am","is","are"]}
      ]
    },

    {"id":"wantto","level":8,"icon":"🎯","kind":"phrases","title":"Diga o que você quer fazer","tip":"Use want to com I ou you e wants to com he ou she.","example":{"en":"I want to travel.","pt":"Eu quero viajar."},
      "items": [
        {"t":"fill","pre":"She","post":"to read.","answer":"wants","pt":"Ela quer ler.","options":["want","wants"]},
        {"t":"fill","pre":"You","post":"to cook.","answer":"want","pt":"Você quer cozinhar.","options":["want","wants"]},
        {"t":"fill","pre":"He","post":"to eat.","answer":"wants","pt":"Ele quer comer.","options":["want","wants"]},
        {"t":"fill","pre":"I","post":"to learn English.","answer":"want","pt":"Eu quero aprender inglês.","options":["want","wants"]},
        {"t":"fill","pre":"She","post":"to go home.","answer":"wants","pt":"Ela quer ir para casa.","options":["want","wants"]}
      ]
    },

    {"id":"planos-d","level":8,"icon":"✏️","kind":"phrases","title":"Complete o plano","tip":"Para dizer o que já planeja fazer, comece com am, is ou are antes de going to.","example":{"en":"We are going to travel.","pt":"Nós vamos viajar."},
      "items": [
        {"t":"fill","pre":"I","post":"going to cook.","answer":"am","pt":"Eu vou cozinhar.","options":["am","is","are"]},
        {"t":"fill","pre":"He","post":"going to read.","answer":"is","pt":"Ele vai ler.","options":["am","is","are"]},
        {"t":"fill","pre":"They","post":"going to play.","answer":"are","pt":"Eles vão jogar.","mode":"type"},
        {"t":"fill","pre":"She","post":"going to study.","answer":"is","pt":"Ela vai estudar.","mode":"type"},
        {"t":"fill","pre":"I","post":"going to work.","answer":"am","pt":"Eu vou trabalhar.","mode":"type"}
      ]
    },

    {"id":"hobbies","level":8,"icon":"🎸","kind":"phrases","title":"O que você gosta de fazer","tip":"Para falar de atividades, você pode usar like seguido de um verbo em -ing.","example":{"en":"I like reading.","pt":"Eu gosto de ler."},
      "items": [
        {"t":"fill","pre":"I like","post":".","answer":"swimming","pt":"Eu gosto de nadar.","options":["reading","swimming","cooking"]},
        {"t":"fill","pre":"She likes","post":".","answer":"cooking","pt":"Ela gosta de cozinhar.","options":["reading","swimming","cooking"]},
        {"t":"fill","pre":"He likes","post":".","answer":"reading","pt":"Ele gosta de ler.","options":["reading","swimming","cooking"]},
        {"t":"fill","pre":"We like","post":".","answer":"swimming","pt":"Nós gostamos de nadar.","options":["reading","swimming","cooking"]},
        {"t":"fill","pre":"They like","post":".","answer":"cooking","pt":"Eles gostam de cozinhar.","options":["reading","swimming","cooking"]}
      ]
    },

    {"id":"prof","level":8,"icon":"🧑‍⚕️","kind":"phrases","title":"Fale de profissões","tip":"Use a ou an antes da profissão quando fala de uma pessoa.","example":{"en":"I am a teacher.","pt":"Eu sou professor."},
      "items": [
        {"t":"fill","pre":"She is a","post":".","answer":"doctor","pt":"Ela é médica.","options":["teacher","doctor","driver","artist"]},
        {"t":"fill","pre":"He is a bus","post":".","answer":"driver","pt":"Ele é motorista de ônibus.","options":["teacher","doctor","driver","artist"]},
        {"t":"fill","pre":"She is an","post":".","answer":"artist","pt":"Ela é artista.","options":["teacher","doctor","driver","artist"]},
        {"t":"fill","pre":"You are a","post":".","answer":"teacher","pt":"Você é professor.","options":["teacher","doctor","driver","artist"]},
        {"t":"fill","pre":"He is a","post":".","answer":"doctor","pt":"Ele é médico.","options":["teacher","doctor","driver","artist"]}
      ]
    },

    {"id":"prof-f","level":8,"icon":"💼","kind":"phrases","title":"O que você quer ser?","tip":"Want to be serve para falar do que você quer ser.","example":{"en":"I want to be a teacher.","pt":"Eu quero ser professor."},
      "items": [
        {"t":"fill","pre":"She wants to be a","post":".","answer":"doctor","pt":"Ela quer ser médica.","options":["teacher","doctor","driver","artist"]},
        {"t":"fill","pre":"He wants to be a bus","post":".","answer":"driver","pt":"Ele quer ser motorista de ônibus.","options":["teacher","doctor","driver","artist"]},
        {"t":"fill","pre":"I want to be an","post":".","answer":"artist","pt":"Eu quero ser artista.","options":["teacher","doctor","driver","artist"]},
        {"t":"fill","pre":"She wants to be a","post":".","answer":"teacher","pt":"Ela quer ser professora.","options":["teacher","doctor","driver","artist"]},
        {"t":"fill","pre":"He wants to be an","post":".","answer":"artist","pt":"Ele quer ser artista.","options":["teacher","doctor","driver","artist"]}
      ]
    },

    {"id":"amanha-d","level":8,"icon":"🌅","kind":"phrases","title":"Amanhã e semana que vem","tip":"Tomorrow é amanhã. Next week significa na semana que vem.","example":{"en":"I will call you tomorrow.","pt":"Eu vou ligar para você amanhã."},
      "items": [
        {"t":"fill","pre":"We will travel","post":".","answer":"next week","pt":"Nós vamos viajar na semana que vem.","options":["tomorrow","next week","today"]},
        {"t":"fill","pre":"I will help you","post":".","answer":"today","pt":"Eu vou ajudar você hoje.","options":["tomorrow","next week","today"]},
        {"t":"fill","pre":"She will cook","post":".","answer":"tomorrow","pt":"Ela vai cozinhar amanhã.","mode":"type"},
        {"t":"fill","pre":"We will work","post":".","answer":"tomorrow","pt":"Nós vamos trabalhar amanhã.","mode":"type"},
        {"t":"fill","pre":"I will study","post":".","answer":"today","pt":"Eu vou estudar hoje.","mode":"type"}
      ]
    },

    {"id":"montar8","level":8,"icon":"🧩","kind":"phrases","title":"Monte seus planos","tip":"Use as formas que você praticou para falar do que quer fazer ou vai fazer.","example":{"en":"I want to learn English.","pt":"Eu quero aprender inglês."},
      "items": [
        {"t":"order","words":["I","will","call","you","tomorrow."],"pt":"Eu vou ligar para você amanhã.","alts":["tomorrow I will call you."]},
        {"t":"order","words":["She","is","going","to","study."],"pt":"Ela vai estudar."},
        {"t":"order","words":["We","will","travel","next","week."],"pt":"Nós vamos viajar na semana que vem.","alts":["next week We will travel."]},
        {"t":"order","words":["He","wants","to","be","a","teacher."],"pt":"Ele quer ser professor."},
        {"t":"order","words":["They","are","going","to","cook."],"pt":"Eles vão cozinhar."}
      ]
    },

    {"id":"montar8b","level":8,"icon":"🧠","kind":"phrases","title":"Convide e combine","tip":"Comece com Can we? para sugerir algo e use Will nas perguntas desta lição.","example":{"en":"Can we meet on Friday?","pt":"Podemos nos encontrar na sexta-feira?"},
      "items": [
        {"t":"order","words":["Will","you","be","at","home?"],"pt":"Você estará em casa?"},
        {"t":"order","words":["Can","we","meet","at","eight?"],"pt":"Podemos nos encontrar às oito?"},
        {"t":"order","words":["I","will","call","you","tonight."],"pt":"Eu vou ligar para você hoje à noite.","alts":["tonight I will call you."]},
        {"t":"order","words":["We","are","going","to","eat","at","home."],"pt":"Nós vamos comer em casa."},
        {"t":"order","words":["I","want","to","see","you","tomorrow."],"pt":"Eu quero ver você amanhã.","alts":["tomorrow I want to see you."]}
      ]
    },

    {"id":"expr","level":9,"icon":"👋","kind":"phrases","title":"Peça para repetir ou falar devagar","tip":"Please torna o pedido mais gentil. Use repeat para repetir e slowly para devagar.","example":{"en":"Please speak slowly.","pt":"Por favor, fale devagar."},
      "items": [
        {"t":"fill","pre":"Can you","post":"that?","answer":"repeat","pt":"Você pode repetir isso?","options":["repeat","read"]},
        {"t":"fill","pre":"I don't","post":".","answer":"understand","pt":"Eu não entendo.","options":["understand","know"]},
        {"t":"fill","pre":"Please speak","post":".","answer":"slowly","pt":"Por favor, fale devagar.","options":["slowly","louder"]},
        {"t":"fill","pre":"Can you","post":"me?","answer":"help","pt":"Você pode me ajudar?","options":["help","call"]},
        {"t":"fill","pre":"I don't","post":".","answer":"know","pt":"Eu não sei.","options":["know","understand"]}
      ]
    },

    {"id":"cump","level":9,"icon":"🌅","kind":"phrases","title":"Cumprimentos","tip":"Good evening é um cumprimento à noite. Use good night ao se despedir à noite.","example":{"en":"Good morning!","pt":"Bom dia!"},
      "items": [
        {"t":"fill","pre":"Good","post":"!","answer":"afternoon","pt":"Boa tarde!","options":["morning","afternoon","evening","night"]},
        {"t":"fill","pre":"Good","post":"!","answer":"evening","pt":"Boa noite! (ao chegar)","options":["morning","afternoon","evening","night"]},
        {"t":"fill","pre":"Good","post":"!","answer":"night","pt":"Boa noite! (ao se despedir)","options":["morning","afternoon","evening","night"]},
        {"t":"fill","pre":"Good","post":", Ana.","answer":"morning","pt":"Bom dia, Ana.","options":["morning","afternoon","evening","night"]},
        {"t":"fill","pre":"Good","post":", Leo.","answer":"evening","pt":"Boa noite, Leo. (ao chegar)","options":["morning","afternoon","evening","night"]}
      ]
    },

    {"id":"apres","level":9,"icon":"🤝","kind":"phrases","title":"Apresente-se","tip":"My name is serve para dizer seu nome e Nice to meet you é prazer em conhecer você.","example":{"en":"My name is Ana.","pt":"Meu nome é Ana."},
      "items": [
        {"t":"fill","pre":"","post":"name is Leo.","answer":"My","pt":"Meu nome é Leo.","options":["My","Your"]},
        {"t":"fill","pre":"Nice to","post":"you.","answer":"meet","pt":"Prazer em conhecer você.","options":["meet","call"]},
        {"t":"fill","pre":"What is your","post":"?","answer":"name","pt":"Qual é o seu nome?","options":["name","job"]},
        {"t":"fill","pre":"This is my","post":".","answer":"friend","pt":"Este é meu amigo.","options":["friend","brother"]},
        {"t":"fill","pre":"Where are you","post":"?","answer":"from","pt":"De onde você é?","options":["from","now"]}
      ]
    },

    {"id":"agrad","level":9,"icon":"🙏","kind":"phrases","title":"Agradeça e peça desculpa","tip":"Thank you é obrigado. Sorry é desculpe e Excuse me ajuda a chamar a atenção.","example":{"en":"Thank you for your help.","pt":"Obrigado pela ajuda."},
      "items": [
        {"t":"fill","pre":"","post":", I'm late.","answer":"Sorry","pt":"Desculpe, estou atrasado.","options":["Sorry","Thanks"]},
        {"t":"fill","pre":"","post":", is this seat free?","answer":"Excuse me","pt":"Com licença, este lugar está livre?","options":["Excuse me","Thank you"]},
        {"t":"fill","pre":"","post":"for the coffee.","answer":"Thank you","pt":"Obrigado pelo café.","options":["Thank you","Excuse me"]},
        {"t":"fill","pre":"You're","post":".","answer":"welcome","pt":"De nada.","options":["welcome","sorry"]},
        {"t":"fill","pre":"","post":", I forgot.","answer":"Sorry","pt":"Desculpe, eu esqueci.","options":["Sorry","Thanks"]}
      ]
    },

    {"id":"tel","level":9,"icon":"📞","kind":"phrases","title":"Ao telefone","tip":"Ao telefone, This is seguido de um nome identifica quem está falando.","example":{"en":"Hi, this is Ana.","pt":"Oi, aqui é a Ana."},
      "items": [
        {"t":"fill","pre":"Can I","post":"to Leo?","answer":"speak","pt":"Posso falar com o Leo?","options":["speak","write"]},
        {"t":"fill","pre":"Please call me","post":".","answer":"back","pt":"Por favor, me ligue de volta.","options":["back","later"]},
        {"t":"fill","pre":"Can you call me","post":"?","answer":"later","pt":"Você pode me ligar mais tarde?","options":["later","now"]},
        {"t":"fill","pre":"","post":"is Ana.","answer":"This","pt":"Aqui é a Ana.","options":["This","That"]},
        {"t":"fill","pre":"Can you hear","post":"?","answer":"me","pt":"Você consegue me ouvir?","options":["me","him"]}
      ]
    },

    {"id":"opin","level":9,"icon":"💭","kind":"phrases","title":"O que você acha?","tip":"Comece com I think para dizer eu acho e use I agree para concordar.","example":{"en":"I think it's good.","pt":"Eu acho que é bom."},
      "items": [
        {"t":"fill","pre":"I","post":"it's easy.","answer":"think","pt":"Eu acho que é fácil.","options":["think","know"]},
        {"t":"fill","pre":"I","post":"with you.","answer":"agree","pt":"Eu concordo com você.","options":["agree","disagree"]},
        {"t":"fill","pre":"I","post":"with you.","answer":"disagree","pt":"Eu discordo de você.","options":["disagree","agree"]},
        {"t":"fill","pre":"I think it's","post":".","answer":"difficult","pt":"Eu acho que é difícil.","options":["difficult","easy"]},
        {"t":"fill","pre":"What do you","post":"?","answer":"think","pt":"O que você acha?","options":["think","want"]}
      ]
    },

    {"id":"conv-d","level":9,"icon":"✏️","kind":"phrases","title":"Respostas de conversa","tip":"Pratique thank you, nice to meet you e excuse me em frases curtas.","example":{"en":"Nice to meet you.","pt":"Prazer em conhecer você."},
      "items": [
        {"t":"fill","pre":"Thank","post":"for your help.","answer":"you","pt":"Obrigado pela ajuda.","options":["you","me"]},
        {"t":"fill","pre":"Excuse","post":", where is the bank?","answer":"me","pt":"Com licença, onde fica o banco?","options":["me","you"]},
        {"t":"fill","pre":"Nice to meet","post":".","answer":"you","pt":"Prazer em conhecer você.","mode":"type"},
        {"t":"fill","pre":"Thank","post":"for the coffee.","answer":"you","pt":"Obrigado pelo café.","mode":"type"},
        {"t":"fill","pre":"Excuse","post":", is this seat free?","answer":"me","pt":"Com licença, este lugar está livre?","mode":"type"}
      ]
    },

    {"id":"origem-d","level":9,"icon":"🌎","kind":"phrases","title":"Idade e origem","tip":"Use I am com a idade e I am from para dizer de onde você é.","example":{"en":"I am from Brazil.","pt":"Eu sou do Brasil."},
      "items": [
        {"t":"fill","pre":"I am ten years","post":".","answer":"old","pt":"Eu tenho dez anos.","options":["old","from"]},
        {"t":"fill","pre":"I am","post":"Brazil.","answer":"from","pt":"Eu sou do Brasil.","options":["from","in"]},
        {"t":"fill","pre":"How old","post":"you?","answer":"are","pt":"Quantos anos você tem?","mode":"type"},
        {"t":"fill","pre":"How","post":"is she?","answer":"old","pt":"Quantos anos ela tem?","mode":"type"},
        {"t":"fill","pre":"Where are you","post":"?","answer":"from","pt":"De onde você é?","mode":"type"}
      ]
    },

    {"id":"montar9","level":9,"icon":"🧩","kind":"phrases","title":"Comece uma conversa","tip":"Leia a tradução como se estivesse conhecendo alguém pela primeira vez.","example":{"en":"My name is Ana.","pt":"Meu nome é Ana."},
      "items": [
        {"t":"order","words":["What","is","your","name?"],"pt":"Qual é o seu nome?"},
        {"t":"order","words":["Nice","to","meet","you."],"pt":"Prazer em conhecer você."},
        {"t":"order","words":["Where","are","you","from?"],"pt":"De onde você é?"},
        {"t":"order","words":["I","am","from","Brazil."],"pt":"Eu sou do Brasil."},
        {"t":"order","words":["Sorry,","I","don't","understand."],"pt":"Desculpe, eu não entendo."}
      ]
    },

    {"id":"montar9b","level":9,"icon":"🧠","kind":"phrases","title":"Mantenha a conversa","tip":"Pratique pedidos para ouvir melhor e frases para encerrar a conversa.","example":{"en":"Can you repeat that, please?","pt":"Você pode repetir isso, por favor?"},
      "items": [
        {"t":"order","words":["Please","speak","slowly."],"pt":"Por favor, fale devagar."},
        {"t":"order","words":["Can","you","call","me","later?"],"pt":"Você pode me ligar mais tarde?"},
        {"t":"order","words":["I","think","you're","right."],"pt":"Eu acho que você está certo."},
        {"t":"order","words":["Thank","you","for","your","help."],"pt":"Obrigado pela ajuda."},
        {"t":"order","words":["See","you","tomorrow."],"pt":"Até amanhã.","alts":["tomorrow See you."]}
      ]
    },

    {"id":"comp","level":10,"icon":"⚖️","kind":"phrases","title":"Compare duas coisas","tip":"Em comparações, than equivale a que. Pratique adjetivos curtos que ganham -er.","example":{"en":"This bag is bigger than mine.","pt":"Esta bolsa é maior que a minha."},
      "items": [
        {"t":"fill","pre":"My bike is","post":"than yours.","answer":"faster","pt":"Minha bicicleta é mais rápida que a sua.","options":["faster","fast"]},
        {"t":"fill","pre":"She is","post":"than me.","answer":"taller","pt":"Ela é mais alta do que eu.","options":["taller","tall"]},
        {"t":"fill","pre":"This book is","post":"than that one.","answer":"shorter","pt":"Este livro é mais curto que aquele.","options":["shorter","short"]},
        {"t":"fill","pre":"Today is","post":"than yesterday.","answer":"colder","pt":"Hoje está mais frio que ontem.","options":["colder","cold"]},
        {"t":"fill","pre":"This room is","post":"than mine.","answer":"smaller","pt":"Este quarto é menor que o meu.","options":["smaller","small"]}
      ]
    },

    {"id":"sup","level":10,"icon":"🏆","kind":"phrases","title":"O maior, o menor e o melhor","tip":"Use the com as formas desta lição. Big vira biggest e good vira best.","example":{"en":"This is the best pizza here.","pt":"Esta é a melhor pizza daqui."},
      "items": [
        {"t":"fill","pre":"It is the","post":"room here.","answer":"biggest","pt":"É o maior quarto daqui.","options":["biggest","bigger"]},
        {"t":"fill","pre":"That is the","post":"bag.","answer":"smallest","pt":"Aquela é a menor bolsa.","options":["smallest","smaller"]},
        {"t":"fill","pre":"She is the","post":"in the class.","answer":"tallest","pt":"Ela é a mais alta da turma.","options":["tallest","taller"]},
        {"t":"fill","pre":"This is the","post":"book here.","answer":"best","pt":"Este é o melhor livro daqui.","options":["best","better"]},
        {"t":"fill","pre":"That is the","post":"car.","answer":"fastest","pt":"Aquele é o carro mais rápido.","options":["fastest","faster"]}
      ]
    },

    {"id":"cont","level":10,"icon":"▶️","kind":"phrases","title":"O que está acontecendo agora?","tip":"Use am, is ou are com um verbo terminado em -ing para falar do que está acontecendo.","example":{"en":"I am reading now.","pt":"Eu estou lendo agora."},
      "items": [
        {"t":"fill","pre":"She","post":"working now.","answer":"is","pt":"Ela está trabalhando agora.","options":["am","is","are"]},
        {"t":"fill","pre":"They","post":"cooking now.","answer":"are","pt":"Eles estão cozinhando agora.","options":["am","is","are"]},
        {"t":"fill","pre":"He","post":"eating now.","answer":"is","pt":"Ele está comendo agora.","options":["am","is","are"]},
        {"t":"fill","pre":"We","post":"studying now.","answer":"are","pt":"Nós estamos estudando agora.","options":["am","is","are"]},
        {"t":"fill","pre":"You","post":"talking now.","answer":"are","pt":"Você está falando agora.","options":["am","is","are"]}
      ]
    },

    {"id":"perf","level":10,"icon":"✅","kind":"phrases","title":"Já fez isso?","tip":"Para falar de experiências, use have ou has mais a forma do verbo que aparece aqui, como seen, tried ou been.","example":{"en":"I have never tried sushi.","pt":"Eu nunca experimentei sushi."},
      "items": [
        {"t":"fill","pre":"She","post":"seen this movie before.","answer":"has","pt":"Ela já viu este filme.","options":["have","has"]},
        {"t":"fill","pre":"We","post":"been here before.","answer":"have","pt":"Nós já estivemos aqui.","options":["have","has"]},
        {"t":"fill","pre":"He","post":"never been to Japan.","answer":"has","pt":"Ele nunca foi ao Japão.","options":["have","has"]},
        {"t":"fill","pre":"I","post":"tried this tea before.","answer":"have","pt":"Eu já experimentei este chá.","options":["have","has"]},
        {"t":"fill","pre":"They","post":"never seen snow.","answer":"have","pt":"Eles nunca viram neve.","options":["have","has"]}
      ]
    },

    {"id":"should","level":10,"icon":"⚠️","kind":"phrases","title":"Conselho ou obrigação","tip":"Use should para um conselho e must para uma obrigação.","example":{"en":"You should drink more water.","pt":"Você deveria beber mais água."},
      "items": [
        {"t":"fill","pre":"You","post":"show your passport.","answer":"must","pt":"Você tem que mostrar o passaporte.","options":["should","must"]},
        {"t":"fill","pre":"You","post":"call her.","answer":"should","pt":"Você deveria ligar para ela.","options":["should","must"]},
        {"t":"fill","pre":"You","post":"wear a seat belt.","answer":"must","pt":"Você precisa usar o cinto de segurança.","options":["should","must"]},
        {"t":"fill","pre":"You","post":"rest today.","answer":"should","pt":"Você deveria descansar hoje.","options":["should","must"]},
        {"t":"fill","pre":"You","post":"pay now.","answer":"must","pt":"Você tem que pagar agora.","options":["should","must"]}
      ]
    },

    {"id":"cond","level":10,"icon":"🔀","kind":"phrases","title":"Se isso acontecer","tip":"Use if para apresentar a condição. No modelo desta lição, a consequência vem com will.","example":{"en":"If it rains, we will stay home.","pt":"Se chover, nós vamos ficar em casa."},
      "items": [
        {"t":"fill","pre":"I will call you","post":"I arrive early.","answer":"if","pt":"Vou te ligar se eu chegar cedo.","options":["if","will"]},
        {"t":"fill","pre":"If you study, you","post":"learn.","answer":"will","pt":"Se você estudar, vai aprender.","options":["if","will"]},
        {"t":"fill","pre":"We will walk","post":"it is sunny.","answer":"if","pt":"Vamos caminhar se fizer sol.","options":["if","will"]},
        {"t":"fill","pre":"If you call, I","post":"answer.","answer":"will","pt":"Se você ligar, vou atender.","options":["if","will"]},
        {"t":"fill","pre":"She will come","post":"you ask.","answer":"if","pt":"Ela vai vir se você pedir.","options":["if","will"]}
      ]
    },

    {"id":"phrasal","level":10,"icon":"🔧","kind":"phrases","title":"Ligue, desligue e volte","tip":"Turn on é ligar, turn off é desligar e come back é voltar.","example":{"en":"Please turn on the light.","pt":"Por favor, acenda a luz."},
      "items": [
        {"t":"fill","pre":"Please turn","post":"the TV.","answer":"off","pt":"Por favor, desligue a TV.","options":["on","off","back"]},
        {"t":"fill","pre":"Come","post":"tomorrow.","answer":"back","pt":"Volte amanhã.","options":["on","off","back"]},
        {"t":"fill","pre":"Turn","post":"the radio.","answer":"on","pt":"Ligue o rádio.","options":["on","off","back"]},
        {"t":"fill","pre":"Turn","post":"your phone.","answer":"off","pt":"Desligue o celular.","options":["on","off","back"]},
        {"t":"fill","pre":"Please come","post":"at eight.","answer":"back","pt":"Por favor, volte às oito.","options":["on","off","back"]}
      ]
    },

    {"id":"misto-d","level":10,"icon":"✏️","kind":"phrases","title":"Complete e revise","tip":"Relembre than em comparações, if em condições e off na expressão turn off.","example":{"en":"My dog is bigger than yours.","pt":"Meu cachorro é maior que o seu."},
      "items": [
        {"t":"fill","pre":"I will call","post":"I can.","answer":"if","pt":"Eu vou ligar se eu puder.","options":["than","if","off"]},
        {"t":"fill","pre":"Turn","post":"the radio.","answer":"off","pt":"Desligue o rádio.","options":["than","if","off"]},
        {"t":"fill","pre":"This bag is smaller","post":"mine.","answer":"than","pt":"Esta bolsa é menor que a minha.","mode":"type"},
        {"t":"fill","pre":"I will walk","post":"it is sunny.","answer":"if","pt":"Vou caminhar se fizer sol.","mode":"type"},
        {"t":"fill","pre":"Please turn","post":"the light.","answer":"off","pt":"Por favor, apague a luz.","mode":"type"}
      ]
    },

    {"id":"montar10","level":10,"icon":"🧩","kind":"phrases","title":"Combine o que aprendeu","tip":"Observe o sentido da frase para decidir como começar.","example":{"en":"She is reading right now.","pt":"Ela está lendo neste momento."},
      "items": [
        {"t":"order","words":["This","bag","is","smaller","than","mine."],"pt":"Esta bolsa é menor que a minha."},
        {"t":"order","words":["You","should","drink","more","water."],"pt":"Você deveria beber mais água."},
        {"t":"order","words":["Please","turn","off","the","TV."],"pt":"Por favor, desligue a TV."},
        {"t":"order","words":["I","have","never","tried","sushi."],"pt":"Eu nunca experimentei sushi."},
        {"t":"order","words":["If","it","rains,","we","will","stay","home."],"pt":"Se chover, nós vamos ficar em casa."}
      ]
    },

    {"id":"montar10b","level":10,"icon":"🎓","kind":"phrases","title":"Revisão final","tip":"Volte às frases de rotina, viagem e conversa antes de terminar.","example":{"en":"Can you speak slowly, please?","pt":"Você pode falar devagar, por favor?"},
      "items": [
        {"t":"order","words":["I","worked","at","home","yesterday."],"pt":"Eu trabalhei em casa ontem.","alts":["at home yesterday I worked."]},
        {"t":"order","words":["I'd","like","a","table","for","two."],"pt":"Eu gostaria de uma mesa para duas pessoas."},
        {"t":"order","words":["We","are","going","to","travel","tomorrow."],"pt":"Nós vamos viajar amanhã.","alts":["tomorrow We are going to travel."]},
        {"t":"order","words":["Have","you","seen","this","movie","before?"],"pt":"Você já viu este filme?"},
        {"t":"order","words":["Call","me","if","you","need","help."],"pt":"Me ligue se precisar de ajuda."}
      ]
    }
  ]
};
