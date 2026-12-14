# Práctica 8 - SQL con MySQL y Node.js

**Alumno:** Miguel Catalá Morante

## Bloque A - Conceptos SQL vs NoSQL

### A1. Tabla, campo y registro

La tabla users tiene 3 campos (id, email y name) y 3 registros,
correspondientes a los usuarios Ana, Max y Lu.

### A2. Tipos de relaciones

1. Usuario – Perfil de facturación (1:1).
2. Usuario – Pedidos (1:N).
3. Pedido – Productos (N:M).
4. Alumno – Asignaturas (N:M).
5. País – Capital (1:1).


### A3. Leer SQL
Todos los usuarios donde su edad sea mayor que 28.

SELECT * FROM products WHERE price < 20;

### A4. ¿SQL o NoSQL?

1. Movimientos de una cuenta bancaria - SQL
   Porque requiere transacciones seguras, consistencia e integridad de los datos.

2. Histórico de pedidos - NoSQL
   Porque permite almacenar el pedido completo en un documento,
   conservando los datos originales de la compra.

3. Catálogo con diferentes atributos - NoSQL
   Porque permite almacenar productos con diferentes estructuras
   y atributos sin tener un esquema fijo.

4. Gestión de usuarios y permisos - SQL
   Porque existen relaciones entre usuarios, roles y permisos
   que se pueden gestionar mediante tablas relacionadas.

### A5. Escalado

El escalado vertical consiste en aumentar los recursos de un servidor, como la RAM o la CPU.
El escalado horizontal consiste en añadir más servidores para repartir la carga de trabajo.
En SQL es más complicado escalar horizontalmente porque las tablas están relacionadas
y se debe mantener la integridad y consistencia de los datos entre los distintos servidores.