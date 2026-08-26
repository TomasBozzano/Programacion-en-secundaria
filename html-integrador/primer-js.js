let compra = 40000;

// Si tiene descuento
if( 50000 <= compra){
    // aplicar un 20% de descuento
    let descuento = compra - (compra * 0.2);
    console.log("Su descuento es del 20% y abonará :", descuento);
}
//SINO
else {
    console.log("No obtiene el descuento :", compra);
}


