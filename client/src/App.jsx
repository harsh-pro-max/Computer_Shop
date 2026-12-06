import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

const App = () => {
  const [invoices, setInvoices] = useState([]);
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    items: [{ description: '', price: 0, quantity: 1 }]
  });

  const fetchInvoices = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/invoices');
      setInvoices(res.data);
    } catch (e) { console.error("Server error", e); }
  };

  useEffect(() => { fetchInvoices(); }, []);

  const handleAddItem = () => {
    setForm({ ...form, items: [...form.items, { description: '', price: 0, quantity: 1 }] });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...form.items];
    newItems[index][field] = value;
    setForm({ ...form, items: newItems });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const total = form.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const data = { ...form, totalAmount: total };
    await axios.post('http://localhost:5000/api/invoices', data);
    alert('Bill Saved!');
    setForm({ customerName: '', customerPhone: '', items: [{ description: '', price: 0, quantity: 1 }] });
    fetchInvoices();
  };

  const downloadPDF = (invoice) => {
    const doc = new jsPDF();
    doc.text("COMPUTER SHOP INVOICE", 105, 20, { align: 'center' });
    doc.text(`Customer: ${invoice.customerName}`, 20, 40);
    doc.autoTable({
      startY: 60,
      head: [['Item Description', 'Price', 'Qty', 'Total']],
      body: invoice.items.map(item => [item.description, `Rs. ${item.price}`, item.quantity, `Rs. ${item.price * item.quantity}`]),
    });
    doc.text(`Total: Rs. ${invoice.totalAmount}`, 20, doc.lastAutoTable.finalY + 15);
    doc.save(`Bill_${invoice.customerName}.pdf`);
  };

  return (
    <div className="p-10 bg-gray-50 min-h-screen font-sans">
      <h1 className="text-4xl font-bold text-center text-blue-800 mb-10">Computer Shop Billing</h1>
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input className="border p-2 rounded" placeholder="Customer Name" value={form.customerName} onChange={e => setForm({...form, customerName: e.target.value})} required />
            <input className="border p-2 rounded" placeholder="Phone" value={form.customerPhone} onChange={e => setForm({...form, customerPhone: e.target.value})} required />
          </div>
          {form.items.map((item, idx) => (
            <div key={idx} className="flex gap-2">
              <input className="flex-1 border p-2 rounded" placeholder="Item Name" value={item.description} onChange={e => handleItemChange(idx, 'description', e.target.value)} />
              <input className="w-24 border p-2 rounded" type="number" placeholder="Price" onChange={e => handleItemChange(idx, 'price', parseFloat(e.target.value))} />
              <input className="w-16 border p-2 rounded" type="number" placeholder="Qty" onChange={e => handleItemChange(idx, 'quantity', parseInt(e.target.value))} />
            </div>
          ))}
          <button type="button" onClick={handleAddItem} className="text-blue-600">+ Add Item</button>
          <button type="submit" className="w-full bg-blue-700 text-white p-3 rounded font-bold hover:bg-blue-800">Generate Bill</button>
        </form>
      </div>
      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-2xl font-bold mb-4">Billing History</h2>
        <div className="grid gap-4">
          {invoices.map((inv, i) => (
            <div key={i} className="bg-white p-4 border rounded flex justify-between items-center shadow-sm">
              <div>
                <p className="font-bold">{inv.customerName}</p>
                <p className="text-sm text-gray-500">Total: Rs. {inv.totalAmount} | {new Date(inv.date).toLocaleDateString()}</p>
              </div>
              <button onClick={() => downloadPDF(inv)} className="bg-green-600 text-white px-4 py-1 rounded">PDF</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
