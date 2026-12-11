

function ProductCard(producto) {
    return (
        <div key={producto.id} className="flex flex-col shadow-md p-6 rounded-xl gap-2 hover:bg-black duration-300 transition-all hover:text-white hover:-translate-y-4 cursor-pointer">
            <img src={producto.imagen} className="rounded-xl" />
            <h3 className="font-bold text-xl">{producto.nombre}</h3>
            <p className="text-texto-dim text-sm">{producto.descripcion}</p>
            <div className="flex justify-between p-4">
            <p className="text-verde font-bold">${producto.valor}</p>
            <p className="text-texto-dim font-bold">Stock: <span className="text-verde font-bold">{producto.stock}</span> unidades</p>
            </div>
        </div>
    );
}

export default ProductCard;