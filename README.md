# EducaIF

Site da escola online EducaIF, feito a partir do layout do Figma.

**Tecnologias:** React + Vite + TypeScript + Tailwind no front, Node/Express na API e PostgreSQL no banco.

## Páginas

- Home
- Catálogo de cursos (busca e filtros)
- Página do curso (módulos, instrutor e matrícula)
- Sobre / Contato
- Login
- Cadastro de aluno
- Cadastro de instrutor

## Como rodar

1. Copiar o `.env.example` para `.env`
2. Subir o banco (precisa do Docker aberto):

```bash
npm run banco
```

3. Instalar as dependências:

```bash
npm install
```

4. Em um terminal, rodar a API:

```bash
npm run servidor
```

5. Em outro terminal, rodar o site:

```bash
npm run dev
```

O site abre em http://localhost:5173

## Estrutura

```
server/        API em Express e o banco.sql (tabelas e cursos)
docs/          diagrama das tabelas do banco (banco-de-dados.md)
src/pages/     uma página para cada tela do Figma
src/components cabeçalho, rodapé e cartão de curso
```
