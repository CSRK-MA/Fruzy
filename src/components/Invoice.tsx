import React, { useRef } from 'react';
import { X, Printer, Download, ImageDown } from 'lucide-react';
import html2canvas from 'html2canvas';

interface InvoiceProps {
  orderData: any;
  onClose: () => void;
}

const Invoice: React.FC<InvoiceProps> = ({ orderData, onClose }) => {
  const invoiceRef = useRef<HTMLDivElement>(null);
  
  // Default order data to prevent errors
  const defaultOrderData = {
    orderId: 'INV-001',
    orderDate: new Date().toLocaleDateString(),
    orderTime: new Date().toLocaleTimeString(),
    total: 0,
    customer: {
      name: 'Customer Name',
      phone: 'Phone Number',
      address: 'Customer Address'
    },
    items: []
  };
  const handleDownloadImage = async () => {
    if (!invoiceRef.current) return;
    // Find the Fruzy heading
    const heading = invoiceRef.current.querySelector('.fruzy-heading');
    const prevClass = heading?.className;
    if (heading) {
      heading.className = "text-3xl font-pacifico text-primary font-bold mb-2"; // solid color
    }

    // Remove scroll and sticky for capture
    const container = invoiceRef.current;
    const stickyHeaders = container.querySelectorAll('.sticky');
    stickyHeaders.forEach(header => header.classList.remove('sticky'));
    const prevMaxHeight = container.style.maxHeight;
    const prevOverflow = container.style.overflowY;
    container.style.maxHeight = 'none';
    container.style.overflowY = 'visible';

    const canvas = await html2canvas(container);
    const imgData = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = imgData;
    a.download = `Fruzy-Invoice-${order.orderId}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Restore styles
    container.style.maxHeight = prevMaxHeight;
    container.style.overflowY = prevOverflow;
    stickyHeaders.forEach(header => header.classList.add('sticky'));
    if (heading && prevClass) heading.className = prevClass;
  };

  
  const order = orderData || defaultOrderData;
  
  const handlePrint = () => {
    const content = invoiceRef.current;
    const printWindow = window.open('', '_blank');
    
    if (content && printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Fruzy - Invoice ${order.orderId}</title>
            <style>
              @page {
                size: A4;
                margin: 10mm;
              }
              body {
                font-family: 'Arial', sans-serif;
                line-height: 1.2;
                color: #333;
                margin: 0;
                padding: 0;
                font-size: 11px;
                height: 100vh;
                display: flex;
                flex-direction: column;
              }
              .invoice-header {
                text-align: center;
                margin-bottom: 8px;
                border-bottom: 2px solid #f36886;
                padding-bottom: 6px;
              }
              .invoice-header h1 {
                color: #f36886;
                font-size: 20px;
                margin: 0 0 2px 0;
                font-weight: bold;
                text-shadow: 1px 1px 2px rgba(243, 104, 134, 0.3);
              }
              .invoice-header p {
                color: #666;
                margin: 1px 0;
                font-size: 9px;
              }
              .invoice-details {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 10px;
                margin-bottom: 8px;
                padding-bottom: 6px;
                border-bottom: 1px dashed #ccc;
              }
              .customer-info, .order-info {
                background: linear-gradient(135deg, #f9f9f9 0%, #f0f0f0 100%);
                padding: 6px;
                border-radius: 6px;
                border: 1px solid #e0e0e0;
                box-shadow: 0 1px 3px rgba(0,0,0,0.1);
              }
              .customer-info h2, .order-info h2 {
                color: #f36886;
                font-size: 11px;
                margin: 0 0 4px 0;
                border-bottom: 1px solid #f36886;
                padding-bottom: 2px;
                font-weight: bold;
              }
              .customer-info p, .order-info p {
                margin: 1px 0;
                font-size: 10px;
              }
              .order-items {
                width: 100%;
                border-collapse: collapse;
                margin-bottom: 8px;
                font-size: 10px;
                border: 1px solid #ddd;
                border-radius: 6px;
                overflow: hidden;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
              }
              .order-items th {
                background: linear-gradient(135deg, #f36886 0%, #e55577 100%);
                color: white;
                padding: 4px;
                text-align: left;
                font-weight: bold;
                font-size: 10px;
                text-shadow: 1px 1px 1px rgba(0,0,0,0.3);
              }
              .order-items td {
                padding: 3px 4px;
                border-bottom: 1px solid #eee;
              }
              .order-items tr:nth-child(even) {
                background-color: #f9f9f9;
              }
              .order-items tr:hover {
                background-color: #f5f5f5;
              }
              .total-row {
                font-weight: bold;
                background: linear-gradient(135deg, #f36886 0%, #e55577 100%) !important;
                color: white;
                font-size: 11px;
                text-shadow: 1px 1px 1px rgba(0,0,0,0.3);
              }
              .footer {
                text-align: center;
                margin-top: auto;
                color: #777;
                font-size: 8px;
                border-top: 2px solid #f36886;
                padding-top: 6px;
                background: linear-gradient(to right, rgba(243, 104, 134, 0.05), rgba(243, 104, 134, 0.1), rgba(243, 104, 134, 0.05));
              }
              .footer p {
                margin: 1px 0;
              }
              .reference-highlight {
                background: linear-gradient(135deg, #f9c74f 0%, #ffdb4d 100%);
                padding: 4px;
                border-radius: 6px;
                text-align: center;
                margin: 6px 0;
                border: 2px dashed #f36886;
                box-shadow: 0 2px 6px rgba(249, 199, 79, 0.3);
              }
              .reference-highlight h3 {
                color: #a9714b;
                margin: 0;
                font-size: 12px;
                font-weight: bold;
                text-shadow: 1px 1px 1px rgba(255,255,255,0.5);
              }
              .reference-highlight p {
                margin: 1px 0;
                font-size: 9px;
              }
              .thank-you-section {
                background: linear-gradient(135deg, rgba(243, 104, 134, 0.1) 0%, rgba(243, 104, 134, 0.05) 50%, rgba(243, 104, 134, 0.1) 100%);
                padding: 6px;
                border-radius: 6px;
                text-align: center;
                margin-top: 6px;
                font-size: 9px;
                border: 1px solid rgba(243, 104, 134, 0.2);
                box-shadow: inset 0 1px 3px rgba(243, 104, 134, 0.1);
              }
              .thank-you-section h3 {
                font-size: 11px;
                margin: 0 0 3px 0;
                color: #f36886;
                font-weight: bold;
              }
              .thank-you-section p {
                margin: 1px 0;
              }
              .compact-spacing {
                line-height: 1.1;
              }
            </style>
          </head>
          <body>
            ${content.innerHTML}
            <script>
              window.onload = function() { window.print(); }
            </script>
          </body>
        </html>
      `);
      
      printWindow.document.close();
    }
  };
  
  const handleDownload = () => {
    const content = invoiceRef.current;
    
    if (!content) return;
    
    const htmlContent = `
      <html>
        <head>
          <title>Fruzy - Invoice ${order.orderId}</title>
          <style>
            @page {
              size: A4;
              margin: 10mm;
            }
            body {
              font-family: 'Arial', sans-serif;
              line-height: 1.2;
              color: #333;
              margin: 0;
              padding: 0;
              font-size: 11px;
              height: 100vh;
              display: flex;
              flex-direction: column;
            }
            .invoice-header {
              text-align: center;
              margin-bottom: 8px;
              border-bottom: 2px solid #f36886;
              padding-bottom: 6px;
            }
            .invoice-header h1 {
              color: #f36886;
              font-size: 20px;
              margin: 0 0 2px 0;
              font-weight: bold;
              text-shadow: 1px 1px 2px rgba(243, 104, 134, 0.3);
            }
            .invoice-header p {
              color: #666;
              margin: 1px 0;
              font-size: 9px;
            }
            .invoice-details {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 10px;
              margin-bottom: 8px;
              padding-bottom: 6px;
              border-bottom: 1px dashed #ccc;
            }
            .customer-info, .order-info {
              background: linear-gradient(135deg, #f9f9f9 0%, #f0f0f0 100%);
              padding: 6px;
              border-radius: 6px;
              border: 1px solid #e0e0e0;
              box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            }
            .customer-info h2, .order-info h2 {
              color: #f36886;
              font-size: 11px;
              margin: 0 0 4px 0;
              border-bottom: 1px solid #f36886;
              padding-bottom: 2px;
              font-weight: bold;
            }
            .customer-info p, .order-info p {
              margin: 1px 0;
              font-size: 10px;
            }
            .order-items {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 8px;
              font-size: 10px;
              border: 1px solid #ddd;
              border-radius: 6px;
              overflow: hidden;
              box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            .order-items th {
              background: linear-gradient(135deg, #f36886 0%, #e55577 100%);
              color: white;
              padding: 4px;
              text-align: left;
              font-weight: bold;
              font-size: 10px;
              text-shadow: 1px 1px 1px rgba(0,0,0,0.3);
            }
            .order-items td {
              padding: 3px 4px;
              border-bottom: 1px solid #eee;
            }
            .order-items tr:nth-child(even) {
              background-color: #f9f9f9;
            }
            .order-items tr:hover {
              background-color: #f5f5f5;
            }
            .total-row {
              font-weight: bold;
              background: linear-gradient(135deg, #f36886 0%, #e55577 100%) !important;
              color: white;
              font-size: 11px;
              text-shadow: 1px 1px 1px rgba(0,0,0,0.3);
            }
            .footer {
              text-align: center;
              margin-top: auto;
              color: #777;
              font-size: 8px;
              border-top: 2px solid #f36886;
              padding-top: 6px;
              background: linear-gradient(to right, rgba(243, 104, 134, 0.05), rgba(243, 104, 134, 0.1), rgba(243, 104, 134, 0.05));
            }
            .footer p {
              margin: 1px 0;
            }
            .reference-highlight {
              background: linear-gradient(135deg, #f9c74f 0%, #ffdb4d 100%);
              padding: 4px;
              border-radius: 6px;
              text-align: center;
              margin: 6px 0;
              border: 2px dashed #f36886;
              box-shadow: 0 2px 6px rgba(249, 199, 79, 0.3);
            }
            .reference-highlight h3 {
              color: #a9714b;
              margin: 0;
              font-size: 12px;
              font-weight: bold;
              text-shadow: 1px 1px 1px rgba(255,255,255,0.5);
            }
            .reference-highlight p {
              margin: 1px 0;
              font-size: 9px;
            }
            .thank-you-section {
              background: linear-gradient(135deg, rgba(243, 104, 134, 0.1) 0%, rgba(243, 104, 134, 0.05) 50%, rgba(243, 104, 134, 0.1) 100%);
              padding: 6px;
              border-radius: 6px;
              text-align: center;
              margin-top: 6px;
              font-size: 9px;
              border: 1px solid rgba(243, 104, 134, 0.2);
              box-shadow: inset 0 1px 3px rgba(243, 104, 134, 0.1);
            }
            .thank-you-section h3 {
              font-size: 11px;
              margin: 0 0 3px 0;
              color: #f36886;
              font-weight: bold;
            }
            .thank-you-section p {
              margin: 1px 0;
            }
            .compact-spacing {
              line-height: 1.1;
            }
          </style>
        </head>
        <body>
          ${content.innerHTML}
        </body>
      </html>
    `;
    
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Fruzy-Invoice-${order.orderId}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white flex justify-between items-center p-4 border-b border-gray-200 rounded-t-2xl">
          <div>
            <h3 className="text-xl font-bold text-primary bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Order Confirmation</h3>
            <p className="text-sm text-gray-600">Your order has been placed successfully!</p>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={handlePrint}
              className="p-2 text-gray-600 hover:text-primary transition-all duration-200 hover:bg-pink-50 rounded-lg"
              aria-label="Print invoice"
            >
              <Printer className="w-5 h-5" />
            </button>
            
            <button 
              onClick={handleDownload}
              className="p-2 text-gray-600 hover:text-primary transition-all duration-200 hover:bg-pink-50 rounded-lg"
              aria-label="Download invoice"
            >
              <Download className="w-5 h-5" />
            </button>
            <button 
              onClick={handleDownloadImage}
              className="p-2 text-gray-600 hover:text-primary transition-all duration-200 hover:bg-pink-50 rounded-lg"
              aria-label="Download invoice as image"
            >
              <ImageDown className="w-5 h-5" />
            </button>
                        
            <button 
              onClick={onClose}
              className="p-2 text-gray-600 hover:text-red-500 transition-all duration-200 hover:bg-red-50 rounded-lg"
              aria-label="Close invoice"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div ref={invoiceRef} className="p-4 compact-spacing">
          <div className="invoice-header text-center mb-3">
            <h1 className="text-3xl font-pacifico text-primary bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent drop-shadow-sm">Fruzy</h1>
            <p className="text-gray-600 text-sm font-medium">Ice Cream & Juice Bar</p>
            <p className="text-xs text-gray-500 mt-1">123 Fruit Street, Flavortown, FV 12345</p>
            <p className="text-xs text-gray-500">Phone: (555) 123-4567 | Email: hello@fruzy.com</p>
          </div>
          
          <div className="reference-highlight">
            <h3>Reference Number: {order.orderId}</h3>
            <p className="text-xs text-brown mt-1">Present this number when collecting your order</p>
          </div>
          
          <div className="invoice-details">
            <div className="customer-info">
              <h2 className="text-sm font-bold mb-2">Invoice To:</h2>
              <p className="text-gray-700 text-xs font-medium">{order.customer.name}</p>
              <p className="text-gray-700 text-xs">{order.customer.phone}</p>
              <p className="text-gray-700 text-xs">{order.customer.address}</p>
            </div>
            
            <div className="order-info">
              <h2 className="text-sm font-bold mb-2">Invoice Details:</h2>
              <p className="text-gray-700 text-xs">
                <span className="font-medium">Reference: </span>
                <span className="text-primary font-semibold">{order.orderId}</span>
              </p>
              <p className="text-gray-700 text-xs">
                <span className="font-medium">Date: </span>
                {order.orderDate}
              </p>
              <p className="text-gray-700 text-xs">
                <span className="font-medium">Time: </span>
                {order.orderTime}
              </p>
              <p className="text-gray-700 text-xs">
                <span className="font-medium">Status: </span>
                <span className="text-yellow-600 font-semibold text-[12px]">Pending</span>
              </p>
            </div>
          </div>
          <div className="my-4"></div>

          <table className="order-items w-full border-collapse mb-3">
            <thead>
              <tr className="bg-gradient-to-r from-pink-500 to-rose-500">
                <th className="py-2 px-3 text-left text-xs text-white font-bold">Item</th>
                <th className="py-2 px-3 text-right text-xs text-white font-bold">Price</th>
                <th className="py-2 px-3 text-right text-xs text-white font-bold">Qty</th>
                <th className="py-2 px-3 text-right text-xs text-white font-bold">Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, index) => (
                <tr key={index} className="border-b border-gray-200 hover:bg-pink-50 transition-colors">
                  <td className="py-2 px-3 text-xs font-medium">{item.name}</td>
                  <td className="py-2 px-3 text-right text-xs">${item.price.toFixed(2)}</td>
                  <td className="py-2 px-3 text-right text-xs font-semibold">{item.quantity}</td>
                  <td className="py-2 px-3 text-right text-xs font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="total-row bg-gradient-to-r from-pink-500 to-rose-500 text-white">
                <td className="py-3 px-3 text-xs font-bold" colSpan={3}>TOTAL AMOUNT</td>
                <td className="py-3 px-3 text-right text-sm font-bold">${order.total.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
          
          <div className="thank-you-section">
            <h3 className="font-bold mb-2 text-primary">🍦 Thank you for choosing Fruzy! 🥤</h3>
            <p className="text-gray-600 mb-1 font-medium">Your order is being prepared with love and fresh ingredients.</p>
            <p className="text-xs text-primary font-semibold px-2 py-1 inline-block">
              <strong>Important:</strong> Present reference number <span className="text-primary">{order.orderId}</span> when collecting
            </p>
            <p className="text-xs text-gray-600 mt-2 font-medium">
              ⏰ Estimated preparation time: 15-20 minutes
            </p>
          </div>
          
          <div className="footer text-center text-gray-500 text-xs mt-3">
            <p className="mb-1 font-medium">Follow us on social media for updates and special offers! 📱</p>
            <p className="mb-1">Instagram: @fruzy_official | Facebook: Fruzy Ice Cream & Juice Bar</p>
            <p className="font-semibold">© 2025 Fruzy - Ice Cream & Juice Bar. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoice;