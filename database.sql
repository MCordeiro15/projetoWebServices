create table autores (
    id serial primary key,
    nome varchar(100) not null
);

CREATE TABLE categorias (
    id serial primary key,
    nome varchar(100) not null
);

CREATE TABLE livros (
    id serial primary key,
    titulo varchar(200) not null,
    ano_publicacao integer,
    autor_id integer,
    categoria_id integer,

    constraint fk_livros_autores
        foreign key (autor_id)
        references autores(id),

    constraint fk_livros_categorias
        foreign key (categoria_id)
        references categorias(id)
);

insert into autores (nome) values
('Rúben Pacheco Correia'),
('Antero de Quental'),
('Dias de Melo');

insert into categorias (nome) values
('História Açoriana'),
('Poesia'),
('Literatura Açoriana');

insert into livros (titulo, ano_publicacao, autor_id, categoria_id) values
('Rabo de Peixe - Toda a Verdade', 2025, 1, 1),
('Sonetos', 1886, 2, 2),
('Pedras Negras', 1964, 3, 3);
