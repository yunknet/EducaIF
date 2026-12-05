-- Banco do EducaIF

CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  senha VARCHAR(200) NOT NULL,
  tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('aluno', 'instrutor')),
  area VARCHAR(120),
  criado_em TIMESTAMP DEFAULT NOW()
);

CREATE TABLE sessoes (
  token VARCHAR(64) PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  expira_em TIMESTAMP NOT NULL
);

CREATE TABLE cursos (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  titulo VARCHAR(120) NOT NULL,
  resumo VARCHAR(255) NOT NULL,
  descricao TEXT NOT NULL,
  categoria VARCHAR(40) NOT NULL,
  nivel VARCHAR(40) NOT NULL,
  horas INTEGER NOT NULL,
  gratuito BOOLEAN DEFAULT TRUE,
  aprender TEXT[] NOT NULL,
  instrutor_nome VARCHAR(120) NOT NULL,
  instrutor_cargo VARCHAR(120) NOT NULL
);

CREATE TABLE modulos (
  id SERIAL PRIMARY KEY,
  curso_id INTEGER NOT NULL REFERENCES cursos(id) ON DELETE CASCADE,
  ordem INTEGER NOT NULL,
  titulo VARCHAR(120) NOT NULL
);

CREATE TABLE aulas (
  id SERIAL PRIMARY KEY,
  modulo_id INTEGER NOT NULL REFERENCES modulos(id) ON DELETE CASCADE,
  ordem INTEGER NOT NULL,
  titulo VARCHAR(160) NOT NULL
);

CREATE TABLE matriculas (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  curso_id INTEGER NOT NULL REFERENCES cursos(id) ON DELETE CASCADE,
  criado_em TIMESTAMP DEFAULT NOW(),
  UNIQUE (usuario_id, curso_id)
);

CREATE TABLE mensagens (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  assunto VARCHAR(160) NOT NULL,
  mensagem TEXT NOT NULL,
  criado_em TIMESTAMP DEFAULT NOW()
);

-- Cursos

INSERT INTO cursos (id, slug, titulo, resumo, descricao, categoria, nivel, horas, gratuito, aprender, instrutor_nome, instrutor_cargo) VALUES
(1, 'desenvolvimento-web', 'Desenvolvimento Web',
 'Aprenda a criar sites do zero com HTML, CSS e JavaScript.',
 'Neste curso você vai aprender os fundamentos do desenvolvimento web, desde a estrutura de uma página com HTML até a criação de layouts com CSS e interações com JavaScript. As aulas são práticas e no final você terá um site completo para o seu portfólio.',
 'Tecnologia', 'Iniciante', 40, TRUE,
 ARRAY['Estrutura de páginas com HTML','Estilização com CSS e Flexbox','Sites responsivos para celular','Interações com JavaScript','Publicar seu site na internet'],
 'Douglas Oliveira Santos', 'Professor'),

(2, 'logica-de-programacao', 'Lógica de Programação',
 'Aprenda a pensar como programador resolvendo problemas passo a passo.',
 'O curso apresenta a base de qualquer linguagem: variáveis, condições, repetições e funções. Usamos exemplos do dia a dia e exercícios curtos para treinar o raciocínio antes de partir para uma linguagem de verdade.',
 'Tecnologia', 'Iniciante', 30, TRUE,
 ARRAY['Montar algoritmos e fluxogramas','Usar variáveis e tipos de dados','Criar condições e laços de repetição','Separar o código em funções'],
 'Ana Paula Ribeiro', 'Professora'),

(3, 'banco-de-dados', 'Banco de Dados',
 'Modele e consulte bancos de dados relacionais com SQL.',
 'Você vai aprender a modelar um banco de dados, criar tabelas e relacionamentos e escrever consultas SQL. No final do curso montamos juntos o banco de um sistema escolar.',
 'Tecnologia', 'Avançado', 45, TRUE,
 ARRAY['Modelagem com entidades e relacionamentos','Criar tabelas com SQL','Fazer consultas com SELECT e JOIN','Inserir, alterar e apagar dados'],
 'Marcos Vinícius Lima', 'Professor'),

(4, 'design-de-interfaces', 'Design de Interfaces',
 'Desenhe telas de sites e aplicativos usando o Figma.',
 'Neste curso você aprende o básico de design de interfaces: cores, tipografia, espaçamento e componentes. Todo o conteúdo é feito no Figma, desde o wireframe até a tela final.',
 'Design', 'Iniciante', 36, TRUE,
 ARRAY['Usar o Figma do zero','Criar uma guia de estilos','Montar wireframes','Fazer telas para desktop e celular'],
 'Juliana Costa', 'Professora'),

(5, 'ingles-instrumental', 'Inglês Instrumental',
 'Leia e entenda textos técnicos em inglês.',
 'O foco do curso é a leitura. Você vai aprender estratégias para entender textos técnicos, manuais e documentações em inglês, mesmo sem dominar a gramática.',
 'Idiomas', 'Intermediário', 60, TRUE,
 ARRAY['Estratégias de leitura','Palavras cognatas e falsos cognatos','Vocabulário da área de tecnologia','Interpretação de manuais'],
 'Roberto Almeida', 'Professor'),

(6, 'empreendedorismo', 'Empreendedorismo',
 'Tire sua ideia do papel e monte o plano do seu negócio.',
 'O curso mostra como transformar uma ideia em um negócio: entender o cliente, montar o modelo de negócio e organizar as finanças básicas.',
 'Gestão', 'Intermediário', 20, TRUE,
 ARRAY['Validar uma ideia de negócio','Montar um modelo de negócio','Noções de finanças','Divulgar seu negócio'],
 'Fernanda Souza', 'Professora');

SELECT setval('cursos_id_seq', 6);

-- Módulos

INSERT INTO modulos (id, curso_id, ordem, titulo) VALUES
(1, 1, 1, 'Introdução à Web'),
(2, 1, 2, 'HTML'),
(3, 1, 3, 'CSS'),
(4, 1, 4, 'JavaScript'),
(5, 1, 5, 'Projeto final'),
(6, 2, 1, 'O que é um algoritmo'),
(7, 2, 2, 'Variáveis e operadores'),
(8, 2, 3, 'Condições'),
(9, 2, 4, 'Repetições e funções'),
(10, 3, 1, 'Modelagem de dados'),
(11, 3, 2, 'Criando tabelas'),
(12, 3, 3, 'Consultas SQL'),
(13, 3, 4, 'Projeto: banco escolar'),
(14, 4, 1, 'Primeiros passos no Figma'),
(15, 4, 2, 'Guia de estilos'),
(16, 4, 3, 'Wireframes e telas'),
(17, 5, 1, 'Estratégias de leitura'),
(18, 5, 2, 'Vocabulário técnico'),
(19, 5, 3, 'Leitura de manuais'),
(20, 6, 1, 'Sua ideia'),
(21, 6, 2, 'Modelo de negócio'),
(22, 6, 3, 'Finanças e divulgação');

SELECT setval('modulos_id_seq', 22);

-- Aulas

INSERT INTO aulas (modulo_id, ordem, titulo) VALUES
(1, 1, 'O que é a internet'),
(1, 2, 'Como funciona um site'),
(1, 3, 'Ferramentas que vamos usar'),
(1, 4, 'Primeiro arquivo HTML'),
(2, 1, 'Estrutura de uma página'),
(2, 2, 'Títulos, parágrafos e listas'),
(2, 3, 'Links e imagens'),
(2, 4, 'Formulários'),
(2, 5, 'Tags semânticas'),
(3, 1, 'Seletores e cores'),
(3, 2, 'Fontes e textos'),
(3, 3, 'Box model'),
(3, 4, 'Flexbox'),
(3, 5, 'Grid'),
(3, 6, 'Media queries'),
(4, 1, 'Variáveis e tipos'),
(4, 2, 'Condições'),
(4, 3, 'Funções'),
(4, 4, 'Manipulando o DOM'),
(4, 5, 'Eventos'),
(4, 6, 'Validação de formulário'),
(5, 1, 'Planejando o site'),
(5, 2, 'Construindo as páginas'),
(5, 3, 'Publicando o site'),
(6, 1, 'Algoritmos no dia a dia'),
(6, 2, 'Fluxogramas'),
(6, 3, 'Pseudocódigo'),
(7, 1, 'Variáveis'),
(7, 2, 'Tipos de dados'),
(7, 3, 'Operadores'),
(8, 1, 'Se e senão'),
(8, 2, 'Escolha caso'),
(9, 1, 'Enquanto'),
(9, 2, 'Para'),
(9, 3, 'Funções'),
(10, 1, 'Entidades e atributos'),
(10, 2, 'Relacionamentos'),
(10, 3, 'Diagrama ER'),
(11, 1, 'CREATE TABLE'),
(11, 2, 'Chaves primárias e estrangeiras'),
(12, 1, 'SELECT e WHERE'),
(12, 2, 'ORDER BY e LIMIT'),
(12, 3, 'JOIN'),
(12, 4, 'INSERT, UPDATE e DELETE'),
(13, 1, 'Modelando o banco escolar'),
(13, 2, 'Consultas do sistema'),
(14, 1, 'Conhecendo a interface'),
(14, 2, 'Quadros e formas'),
(15, 1, 'Cores'),
(15, 2, 'Tipografia'),
(15, 3, 'Componentes'),
(16, 1, 'Wireframe'),
(16, 2, 'Tela desktop'),
(16, 3, 'Tela mobile'),
(17, 1, 'Skimming e scanning'),
(17, 2, 'Cognatos'),
(18, 1, 'Termos de informática'),
(18, 2, 'Siglas comuns'),
(19, 1, 'Lendo um manual'),
(19, 2, 'Lendo uma documentação'),
(20, 1, 'De onde vêm as ideias'),
(20, 2, 'Conhecendo o cliente'),
(21, 1, 'Canvas de modelo de negócio'),
(21, 2, 'Proposta de valor'),
(22, 1, 'Custos e preço'),
(22, 2, 'Redes sociais para negócios');
