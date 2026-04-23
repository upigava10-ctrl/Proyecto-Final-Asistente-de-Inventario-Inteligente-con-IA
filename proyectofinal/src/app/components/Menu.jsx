export const Menu =()=>{
return(<>
<header>
    <nav id="menuNav">
        <div className="navRef"><a href="../">Inicio</a></div>
        <div className="navRef"><a href="../Producto/inventario">Ver</a></div>
        <div className="navRef"><a href="../Producto/actualizar">Actualizar</a></div>
        <div className="navRef"><a href="../Producto/nuevo">Generar</a></div>
        <div className="navRef"><a href="../Producto/eliminar">Eliminar</a></div>
    </nav>
</header>
</>);
}