import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

//criando dois itens
const item1 = await createItem("Nissan Skyline Brian Velozes e Furiosos com Som - Acende Faróis - De Metal - GTR R34 - Escala 1:32 Envio Imediato", 99.00, 100);
const item2 = await createItem("MP3 car", 550.00, 2);
const item3 = await createItem("Fone de Ouvido Bluetooth", 150.00, 2);
const item4 = await createItem("Teclado Mecânico RGB", 300.00, 1);
const item5 = await createItem("COMPUTADOR COMPLETO - CPU MONITOR TECLADO E MOUSE - PARA TRABALHO E ESTUDOS - ESCOLHA NAS VARIAÇÕES", 474.05, 30);

// adicionei dois itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.addItem(myCart, item3);
await cartService.addItem(myCart, item4);
await cartService.addItem(myCart, item5);

await cartService.removeItem(myCart, item1);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item3);
await cartService.removeItem(myCart, item4);
await cartService.removeItem(myCart, item5);

// await cartService.removeItem(myCart, item2);

await cartService.displaycart(myCart);
// deletei dois itens do carrinho
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);
await cartService.calculateTotal(myCart);
