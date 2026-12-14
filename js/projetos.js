/* =========================================
   BANCO DE DADOS DOS PROJETOS
   ========================================= */
   
   const projetosData = {

    administrativo: {
        titulo: "Administrativo",
        descricao: "O projeto Administrativo do PET Ciências Computacionais promove a organização e a produtividade dos projetos do grupo, além de desenvolver as habilidades profissionais dos petianos por meio de reuniões, atividades e processos estratégicos. Ele atua como suporte para garantir o sucesso das iniciativas e a continuidade das atividades do programa.",
        imagemURL: "imagens/main/adm.png",
        classe: "administrativo",
        paragrafo1: "O Administrativo do PET Ciências Computacionais é uma iniciativa voltada à organização, estratégia e desenvolvimento humano, que busca atender às demandas do grupo e maximizar os resultados de seus projetos. Focado no crescimento profissional dos petianos, o projeto realiza reuniões periódicas, organiza atas e processos autoavaliativos, elabora certificados e gerencia os processos de seleção de novos membros, promovendo integração e eficiência no grupo.",
        paragrafo2: "Além de impulsionar o desenvolvimento individual, o projeto desempenha um papel crucial na produtividade das iniciativas do PET. Um mapeamento anual é realizado para coletar informações detalhadas de cada projeto, o que permite identificar metas ainda não atingidas e desenvolver estratégias colaborativas para superá-las. Em 2024, foram introduzidas a documentação formal das iniciativas e a criação de manuais para eventos, facilitando a continuidade e servindo como referência para novos membros.",
        paragrafo3: "Essas ações estruturadas reforçam a capacidade do grupo de enfrentar desafios e garantir a continuidade de suas atividades. A introdução de manuais e práticas documentadas é parte de um esforço maior para preservar o conhecimento adquirido e assegurar que as transições de equipe sejam mais fluidas. Essa abordagem é especialmente relevante para novos petianos, que encontram no projeto de liderança um suporte essencial para sua integração.",
        paragrafo4: "Com uma abordagem de suporte estratégico, o projeto busca continuamente melhorar os processos e as iniciativas do PET Ciências Computacionais. Para 2025, espera-se alcançar novos níveis de desenvolvimento, consolidar as práticas implementadas e atuar na estabilização de iniciativas impactadas por eventos adversos, como as enchentes no estado do Rio Grande do Sul. Assim, o projeto se firma como um pilar indispensável para o sucesso e a evolução do grupo."
    },

/* ================================================================================== */

    almoxarifado: {
        titulo: "Almoxarifado",
        descricao: "O projeto Almoxarifado organiza e monitora materiais essenciais do PET Ciências Computacionais, distinguindo itens de estoque e materiais patrimoniais. Acompanhe o desenvolvimento desta iniciativa e saiba como estamos criando um sistema de controle que otimiza o uso e a preservação dos recursos do grupo!",
        imagemURL: "imagens/main/almoxarifado.png",
        classe: "almoxarifado",
        paragrafo1: "O Almoxarifado foi criado para solucionar a necessidade de organização e controle dos materiais do PET Ciências Computacionais, prevenindo perdas e melhorando o gerenciamento de recursos.",
        paragrafo2: "O projeto, ainda em desenvolvimento, classifica os materiais em duas categorias principais: patrimoniais e não-patrimoniais.",
        paragrafo3: "Materiais não-patrimoniais são itens de estoque, que estão disponíveis sem a necessidade de solicitação formal, enquanto os patrimoniais requerem um processo de empréstimo.",
        paragrafo4: "A próxima etapa envolve a criação de uma aplicação que permitirá o controle e o acesso facilitado ao almoxarifado, otimizando o processo de empréstimo. Esse sistema será exclusivo para os membros do PET C3, com até 16 usuários comuns e 2 administradores, promovendo um uso mais eficiente e seguro dos materiais do grupo."
    },

/* ================================================================================== */


    alongapet: {
        titulo: "AlongaPET",
        descricao: "O AlongaPET incentiva alunos da FURG a praticarem esportes para melhorar a saúde física, mental e a criatividade. Com atividades como futsal e handebol, o projeto promove o bem-estar e a socialização no ambiente universitário. Saiba mais sobre essa iniciativa em crescimento!",
        imagemURL: "imagens/main/alongapet_preto.png",
        classe: "alongapet",
        paragrafo1: "O AlongaPET é um projeto de extensão que visa estimular a prática esportiva entre os alunos da FURG, especialmente os do Centro de Ciências Computacionais.",
        paragrafo2: "Inspirado por estudos sobre os benefícios do esporte na saúde física e mental, o AlongaPET busca reduzir o estresse e melhorar a criatividade e a interação entre os participantes.",
        paragrafo3: "A iniciativa oferece atualmente atividades de futsal, vôlei e handebol, promovendo encontros regulares para prática e integração.",
        paragrafo4: "Apesar dos desafios, como a dependência de locais específicos para as atividades, o AlongaPET já realizou quatro encontros até novembro de 2024, com foco em futsal e handebol. O projeto continua a se expandir, visando alcançar um público maior e reforçar a importância da atividade física na vida acadêmica. Conheça mais sobre as atividades e a programação do AlongaPET!"
    },

/* =====================================

    bytleas: {
        titulo: "The Bytleas",
        descricao: "O Projeto The Bytleas é uma iniciativa do PET C3 com o objetivo de solidificar o conhecimento adquirido pelos alunos na disciplina de Algoritmos e Estruturas de Dados I, preenchendo possíveis lacunas de aprendizado e contribuindo para a comunidade do C3, baseando-se nos pilares de Ensino e Pesquisa.",
        imagemURL: "imagens/main/bytleas.png",
        classe: "bytleas",
        paragrafo1: "Com um foco voltado para a prática e a colaboração, o Projeto The Bytleas busca melhorar o desempenho acadêmico dos participantes, além de aumentar o interesse pela área e promover o pertencimento à comunidade acadêmica do Centro de Ciências Computacionais. O objetivo é solidificar o conhecimento adquirido pelos alunos na disciplina de Algoritmos e Estruturas de Dados I, preenchendo possíveis lacunas de aprendizado e contribuindo para a redução das taxas de reprovação nesta cadeira.",
        paragrafo2: "As atividades serão realizadas de forma presencial, com encontros quinzenais ao longo do ano. Cada encontro será estruturado com material visual (como slides e vídeos explicativos) e listas de exercícios cooperativas, onde os alunos poderão trabalhar em grupo para resolver problemas práticos e reforçar os conceitos de algoritmos e estrutura de dados. A metodologia será baseada no ensino ativo, com ênfase na resolução de problemas e na troca de conhecimentos entre os participantes, estimulando a colaboração e o aprendizado conjunto.",
        paragrafo3: "O projeto é destinado aos alunos dos cursos de Engenharia de Automação, Engenharia de Computação e Sistemas de Informação que sentem a necessidade de reforçar seu conhecimento na disciplina ou que desejam melhorar seu desempenho acadêmico, mas também estão motivados a participar de um ambiente colaborativo. Não há um pré-requisito formal, exceto o interesse genuíno em aprender e em contribuir com o grupo.",
        paragrafo4: "A duração do projeto será anual, com uma série de encontros e atividades ao longo de 12 meses. O desempenho do projeto será avaliado com base nas médias de notas dos alunos das turmas que participarem do projeto, comparando os resultados das turmas anteriores e posteriores à implementação do The Bytleas. Além disso, será realizada uma avaliação contínua da satisfação e do engajamento dos participantes, por meio de feedbacks regulares. Os principais resultados esperados são o aumento do desempenho acadêmico, a diminuição das taxas de reprovação na disciplina e o fortalecimento do interesse pela área de algoritmos e programação."
    },
============================================= */
/* ========================================

    lego: {
        titulo: "Scratch",
        descricao: "Ensinar lógica e pensamento computacional para jovens pode ser divertido! O Scratch nas Escolas leva o universo da programação e da lógica para alunos de escolas públicas em Rio Grande, criando bases sólidas para o futuro acadêmico e profissional. Saiba mais sobre essa iniciativa inspiradora!",
        imagemURL: "imagens/main/lego.png",
        classe: "lego",
        paragrafo1: "O projeto Scratch nas Escolas é uma iniciativa voltada para despertar o raciocínio lógico e o pensamento computacional em alunos do ensino médio de escolas públicas no município de Rio Grande.",
        paragrafo2: "Através de encontros presenciais semanais, os estudantes aprendem os conceitos básicos de lógica por meio de fluxogramas e dão seus primeiros passos em programação com o Scratch.",
        paragrafo3: "O objetivo é oferecer uma introdução prática e interativa, preparando os jovens para o mundo da tecnologia e incentivando o desenvolvimento de habilidades essenciais para o século XXI.",
        paragrafo4: "O Scratch nas Escolas é um projeto derivado do LEGO nas Escolas, um dos projetos mais antigos do PET C3, ainda em atividade."
    },
========================================== */

/* ================================ NOVA DESCRIÇÃO PARA O THE BYTLEAS================================================== */
    bytleas: {
        titulo: "The Bytleas",
        descricao: "Ensinar lógica e pensamento computacional para jovens pode ser divertido! O The Bytleas leva o universo da programação e da lógica para alunos de escolas públicas em Rio Grande, criando bases sólidas para o futuro acadêmico e profissional. Saiba mais sobre essa iniciativa inspiradora!",
        imagemURL: "imagens/main/bytleas.png",
        classe: "bytleas",
        paragrafo1: "O projeto The Bytleas é uma iniciativa voltada para despertar o raciocínio lógico e o pensamento computacional em alunos do ensino médio de escolas públicas no município de Rio Grande.",
        paragrafo2: "Através de encontros presenciais semanais, os estudantes aprendem os conceitos básicos de lógica por meio de fluxogramas e dão seus primeiros passos em programação com o Scratch.",
        paragrafo3: "O objetivo é oferecer uma introdução prática e interativa, preparando os jovens para o mundo da tecnologia e incentivando o desenvolvimento de habilidades essenciais para o século XXI.",
        paragrafo4: "O The Bytleas é um projeto derivado do Scratch nas Escolas, um dos projetos mais antigos do PET C3, ainda em atividade."
    },

/* ================================================================================== */

    momentos: {
        titulo: "Momentos PET",
        descricao: "A iniciativa de mídia do PET C3, o Momento PETs, traz histórias, dicas de carreira e muito conhecimento para os estudantes de Computação da FURG. Desde experiências de alunos até entrevistas com professores e curiosidades sobre a área, o projeto aproxima você da prática acadêmica e do mercado de tecnologia. Conheça mais!",
        imagemURL: "imagens/main/momentos.png",
        classe: "momentos",
        paragrafo1: "O Momento PETs é o projeto de mídia do PET C3 que aproxima os estudantes de Computação da FURG do universo acadêmico e do mercado de tecnologia por meio de conteúdos informativos e inspiradores. Dentro dele, encontramos diversas frentes:",
        paragrafo2: "Experiências no C3: Focado em entrevistas com alunos próximos à graduação, compartilha histórias sobre como vivências acadêmicas ajudaram a moldar suas carreiras.",
        paragrafo3: "Divulga C3: Divulga os principais projetos científicos em andamento, destacando informações sobre bolsas, vagas e professores coordenadores, incentivando o engajamento na pesquisa.  ",
        paragrafo4: "Momento Curiosidades: Traz vídeos curtos no YouTube com pílulas de conhecimento sobre o vasto universo das ciências exatas. PET-à-Tête-Cast: Um podcast em formato de entrevistas com professores e técnicos do C3, que narram suas trajetórias acadêmicas, profissionais e pessoais, incentivando estudantes com histórias de sucesso."
    },

/* ================================================================================== */

    pet: {
        titulo: "PET de Ciências Computacionais",
        descricao: "O PET Ciências Computacionais é um grupo de 18 estudantes de automação, computação e sistemas de informação que, com a orientação de um professor, explora ensino, pesquisa e extensão para criar experiências de aprendizado únicas.",
        imagemURL: "imagens/main/logo_pet_preta.png",
        classe: "pet",
        paragrafo1: "O PET (Programa de Educação Tutorial), criado em 1979 pela CAPES e consolidado pelo Ministério da Educação, é uma iniciativa que visa integrar ensino, pesquisa e extensão em grupos organizados por cursos nas Instituições de Ensino Superior do país.",
        paragrafo2: "Orientados pela educação tutorial e pelo princípio da indissociabilidade entre ensino e prática, os grupos PET, formados por estudantes e tutores docentes, promovem uma formação completa, expandindo o conhecimento e contribuindo para uma compreensão integral do mundo e da própria carreira.",
        paragrafo3: "No PET Ciências Computacionais, esse espírito se traduz em projetos que impactam a vida acadêmica e profissional dos membros e de toda a comunidade universitária.",
        paragrafo4: "Quer saber mais? Acompanhe nossas ações e projetos ou siga-nos no Instagram @petc3furg."
    },

/* ================================================================================== */

    petcode: {
        titulo: "PETCode",
        descricao: "O PETCode é o espaço para experimentação prática e troca de conhecimento em computação, automação e sistemas. Com uma variedade de subprojetos, o PETCode promove a inovação e o desenvolvimento acadêmico. Curioso sobre como isso é feito? Saiba mais!",
        imagemURL: "imagens/main/petcode.png",
        classe: "petcode",
        paragrafo1: "O PETCode é um projeto do PET C3 voltado à aplicação prática dos conhecimentos adquiridos durante a graduação, alinhando-se aos três pilares do Programa de Educação Tutorial: Ensino, Pesquisa e Extensão.",
        paragrafo2: "Dentro do PETCode, os alunos têm a oportunidade de se envolver em subprojetos como a criação de uma apostila técnica, a Oficina de Joomla, postagens educacionais sobre temas de computação e automação, e até na automação da sala do PET.",
        paragrafo3: "Outras iniciativas práticas incluem o desenvolvimento de um programa para facilitar o processo de criação de atas de reunião e o site oficial do PET C3.",
        paragrafo4: "O PETCode é uma excelente oportunidade para exercitar habilidades, aprender e colaborar em projetos inovadores."
    },

/* ================================================================================== */

    revista: {
        titulo: "Revista",
        descricao: "A ICCEEg é uma revista digital que dá voz à pesquisa acadêmica nas áreas de ciências exatas e engenharia. Aberta para submissões e com revisão anônima, a revista incentiva a troca de conhecimento e o crescimento científico. Explore mais sobre como participar!",
        imagemURL: "imagens/main/revista.png",
        classe: "revista",
        paragrafo1: "A ICCEEg (Revista de Iniciação Científica em Ciências Exatas e Engenharia) é um periódico semestral digital, dedicado a divulgar pesquisas de acadêmicos ligados às ciências exatas e à engenharia.",
        paragrafo2: "De acesso livre, a revista busca estimular a disseminação de conhecimento nessas áreas por meio da publicação de artigos acessíveis a todos.",
        paragrafo3: "Suas edições têm submissão aberta ao público, e a revisão dos artigos ocorre de forma anônima por voluntários comprometidos, garantindo uma avaliação imparcial e enriquecedora.",
        paragrafo4: "A ICCEEg é uma excelente oportunidade para alunos e pesquisadores contribuírem com a comunidade científica e impulsionarem suas carreiras acadêmicas."
    },
};

/* =========================================
   FUNÇÃO ÚNICA PARA CARREGAR CONTEÚDO
========================================= */

function carregarProjeto(idProjeto) {
    const dados = projetosData[idProjeto];
    if (!dados) return;

    // Dispara a animação do círculo principal (simula uma transição)
    adicionarAnimacao();

    setTimeout(() => {
        // Atualiza a Seção 1
        document.getElementById('titulo').textContent = dados.titulo;
        document.getElementById('descricao').textContent = dados.descricao;
        document.getElementById('logobola').src = dados.imagemURL;
        
        // Troca a classe no <html> para aplicar as variáveis de cor (tema do projeto)
        document.documentElement.className = dados.classe;

        // Atualiza a Seção 2 (Saiba Mais)
        document.getElementById('titulo2').textContent = dados.titulo;
        document.getElementById('paragrafo1').textContent = dados.paragrafo1;
        document.getElementById('paragrafo2').textContent = dados.paragrafo2;
        document.getElementById('paragrafo3').textContent = dados.paragrafo3;
        document.getElementById('paragrafo4').textContent = dados.paragrafo4;
    }, 330); 
}
