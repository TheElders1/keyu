import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/money";
import OrderStatusSelect from "@/components/admin/OrderStatusSelect";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({ params }: { params: { id: string } }) {
  const order = await prisma.order.findUnique({
    where: { id: Number(params.id) },
    include: { items: true },
  });
  if (!order) notFound();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Order {order.orderNumber}</h1>
        <OrderStatusSelect orderId={order.id} current={order.status} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-3 font-semibold">Customer</h2>
          <p className="text-sm">{order.customerName}</p>
          <p className="text-sm text-neutral-600">{order.customerEmail}</p>
          <p className="text-sm text-neutral-600">{order.customerPhone}</p>
          {order.customerWhatsapp && <p className="text-sm text-neutral-600">WhatsApp: {order.customerWhatsapp}</p>}
        </div>

        <div className="card p-5">
          <h2 className="mb-3 font-semibold">Delivery</h2>
          <p className="text-sm">{order.fullAddress}</p>
          <p className="text-sm text-neutral-600">{order.city}, {order.state}</p>
          {order.landmark && <p className="text-sm text-neutral-600">Landmark: {order.landmark}</p>}
          {order.deliveryInstructions && <p className="text-sm text-neutral-600">Note: {order.deliveryInstructions}</p>}
        </div>
      </div>

      <div className="card mt-6 p-5">
        <h2 className="mb-3 font-semibold">Items</h2>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 text-neutral-500">
              <th className="py-2">Product</th>
              <th className="py-2">Size/Colour</th>
              <th className="py-2">Qty</th>
              <th className="py-2">Unit Price</th>
              <th className="py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id} className="border-b border-neutral-100">
                <td className="py-2">{item.name}</td>
                <td className="py-2">{item.size} / {item.color}</td>
                <td className="py-2">{item.quantity}</td>
                <td className="py-2">{formatNaira(item.unitPrice)}</td>
                <td className="py-2">{formatNaira(item.unitPrice * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="ml-auto mt-4 max-w-xs space-y-1 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatNaira(order.subtotal)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>{order.freeShippingApplied ? "FREE" : formatNaira(order.shippingFee)}</span></div>
          {order.discountAmount > 0 && (
            <div className="flex justify-between"><span>Discount {order.discountCode ? `(${order.discountCode})` : ""}</span><span>-{formatNaira(order.discountAmount)}</span></div>
          )}
          <div className="flex justify-between border-t border-neutral-200 pt-1 font-bold"><span>Total</span><span>{formatNaira(order.total)}</span></div>
        </div>
      </div>

      <div className="card mt-6 p-5 text-sm text-neutral-600">
        <p>Payment Method: <strong>{order.paymentMethod === "PAYSTACK" ? "Paystack" : "Manual Bank Transfer"}</strong></p>
        {order.paystackReference && <p>Paystack Reference: {order.paystackReference}</p>}
        <p>Order placed: {order.createdAt.toLocaleString()}</p>
      </div>
    </div>
  );
}
