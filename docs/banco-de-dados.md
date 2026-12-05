# Banco de dados do EducaIF

Banco: **PostgreSQL 16**. O script completo (tabelas e cursos de exemplo) está em [`server/banco.sql`](../server/banco.sql).

## Diagrama das tabelas

```mermaid
erDiagram
    usuarios ||--o{ sessoes : "tem"
    usuarios ||--o{ matriculas : "faz"
    cursos ||--o{ matriculas : "recebe"
    cursos ||--o{ modulos : "tem"
    modulos ||--o{ aulas : "tem"

    usuarios {
        SERIAL id PK
        VARCHAR nome
        VARCHAR email UK
        VARCHAR senha "senha com hash (scrypt)"
        VARCHAR tipo "aluno ou instrutor"
        VARCHAR area "curso que o instrutor quer ensinar"
        TIMESTAMP criado_em
    }

    sessoes {
        VARCHAR token PK "hash do token do cookie"
        INTEGER usuario_id FK
        TIMESTAMP expira_em
    }

    cursos {
        SERIAL id PK
        VARCHAR slug UK
        VARCHAR titulo
        VARCHAR resumo
        TEXT descricao
        VARCHAR categoria
        VARCHAR nivel
        INTEGER horas
        BOOLEAN gratuito
        TEXT_ARRAY aprender
        VARCHAR instrutor_nome
        VARCHAR instrutor_cargo
    }

    modulos {
        SERIAL id PK
        INTEGER curso_id FK
        INTEGER ordem
        VARCHAR titulo
    }

    aulas {
        SERIAL id PK
        INTEGER modulo_id FK
        INTEGER ordem
        VARCHAR titulo
    }

    matriculas {
        SERIAL id PK
        INTEGER usuario_id FK
        INTEGER curso_id FK
        TIMESTAMP criado_em
    }

    mensagens {
        SERIAL id PK
        VARCHAR nome
        VARCHAR email
        VARCHAR assunto
        TEXT mensagem
        TIMESTAMP criado_em
    }
```

## Tabelas

| Tabela | Para que serve |
|---|---|
| `usuarios` | Alunos e instrutores cadastrados. A senha é salva com hash, nunca em texto puro. |
| `sessoes` | Login do usuário. Cada login cria uma sessão que vale 7 dias. Ao sair, ela é apagada. |
| `cursos` | Os cursos do catálogo (6 cursos cadastrados). |
| `modulos` | Módulos de cada curso. |
| `aulas` | Aulas de cada módulo. |
| `matriculas` | Liga o aluno ao curso. Um aluno não consegue se matricular duas vezes no mesmo curso (`UNIQUE`). |
| `mensagens` | Mensagens enviadas pelo formulário de contato da página Sobre. |

## Relacionamentos

- Um **usuário** pode ter várias **sessões** e várias **matrículas**.
- Um **curso** tem vários **módulos**, e cada módulo tem várias **aulas**.
- **matriculas** é a tabela que liga **usuarios** e **cursos** (muitos para muitos).
- Se um usuário ou curso for apagado, as matrículas, sessões, módulos e aulas ligados a ele também são apagados (`ON DELETE CASCADE`).
