create table productos (
    id int primary key,
    nombre text not null,
    descripcion text,
    precio numeric(10,2),
    categoria text,
    creado_en timestamptz default now(),
    status int default 1
);
