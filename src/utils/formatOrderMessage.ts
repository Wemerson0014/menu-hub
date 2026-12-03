import type { CartItem } from "../contexts/CartContext";

function formatOrderMessage(items: CartItem[], total: number) {
  const formattedItems = items
    .map((item) => {
      const unitPrice = item.product.price.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });

      const subtotal = (item.product.price * item.quantity).toLocaleString(
        "pt-BR",
        {
          style: "currency",
          currency: "BRL",
        },
      );

      return `• ${item.product.name}
Quantidade: ${item.quantity}
Valor unitário: ${unitPrice}
Subtotal: ${subtotal}`;
    })
    .join("\n\n");

  const formattedTotal = total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return `Olá, Débora! Tudo bem?

Gostaria de fazer o seguinte pedido:

*ITENS DO PEDIDO*

${formattedItems}

*TOTAL DO PEDIDO: ${formattedTotal}*

Aguardo a confirmação. Obrigado!`;
}

export default formatOrderMessage;
