import React, { useState, useEffect } from 'react';
import { Loader2, Package, CheckCircle, Clock, XCircle, Truck } from 'lucide-react';
import api from '../../../services/api';

export default function CommandesIndex() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la mise à jour du statut");
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'en_attente': return <Clock className="w-4 h-4 text-orange-500" />;
      case 'expediee': return <Truck className="w-4 h-4 text-blue-500" />;
      case 'livree': return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      case 'annulee': return <XCircle className="w-4 h-4 text-red-500" />;
      default: return <Package className="w-4 h-4 text-stone-500" />;
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'en_attente': return 'bg-orange-50 text-orange-700';
      case 'expediee': return 'bg-blue-50 text-blue-700';
      case 'livree': return 'bg-emerald-50 text-emerald-700';
      case 'annulee': return 'bg-red-50 text-red-700';
      default: return 'bg-stone-50 text-stone-700';
    }
  };

  if (loading) return <div className="flex justify-center p-10"><Loader2 className="w-8 h-8 animate-spin text-emerald-600" /></div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-emerald-950">Commandes</h1>
          <p className="text-stone-500">Gérez les achats de la boutique</p>
        </div>
      </div>

      <div className="space-y-6">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
            <div className="p-6 border-b border-stone-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="font-bold text-emerald-950 text-lg">Commande #{order.id}</h3>
                <p className="text-sm text-stone-500">{new Date(order.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-stone-500">Total</p>
                  <p className="font-bold text-emerald-950 text-xl">{order.total_amount}€</p>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${getStatusBg(order.status)}`}>
                    {getStatusIcon(order.status)}
                    <span className="capitalize">{order.status.replace('_', ' ')}</span>
                  </span>
                  
                  <select 
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className="ml-2 bg-stone-50 border border-stone-200 text-stone-700 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 p-2"
                  >
                    <option value="en_attente">En attente</option>
                    <option value="expediee">Expédiée</option>
                    <option value="livree">Livrée</option>
                    <option value="annulee">Annulée</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-6 bg-stone-50/50 flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                <h4 className="font-bold text-stone-700 mb-4 text-sm uppercase tracking-wider">Client & Livraison</h4>
                <div className="bg-white p-4 rounded-xl border border-stone-100">
                  <p className="font-bold text-emerald-950 mb-1">{order.customer_name}</p>
                  <p className="text-sm text-stone-600 mb-1">{order.customer_email}</p>
                  <p className="text-sm text-stone-600 mb-3">{order.customer_phone}</p>
                  <div className="pt-3 border-t border-stone-100">
                    <p className="text-sm text-stone-600 whitespace-pre-wrap">{order.customer_address}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex-[2]">
                <h4 className="font-bold text-stone-700 mb-4 text-sm uppercase tracking-wider">Articles ({order.items.length})</h4>
                <div className="bg-white rounded-xl border border-stone-100 overflow-hidden divide-y divide-stone-100">
                  {order.items.map((item: any) => (
                    <div key={item.id} className="p-4 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-emerald-950">{item.product?.title || 'Produit inconnu'}</p>
                        <p className="text-sm text-stone-500">{item.unit_price}€ x {item.quantity}</p>
                      </div>
                      <p className="font-bold text-emerald-700">{(item.unit_price * item.quantity).toFixed(2)}€</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {orders.length === 0 && (
          <div className="bg-white p-10 text-center rounded-2xl border border-stone-100">
            <Package className="w-12 h-12 text-stone-300 mx-auto mb-4" />
            <h3 className="font-bold text-stone-700 text-lg mb-2">Aucune commande</h3>
            <p className="text-stone-500">Les nouvelles commandes apparaîtront ici.</p>
          </div>
        )}
      </div>
    </div>
  );
}
