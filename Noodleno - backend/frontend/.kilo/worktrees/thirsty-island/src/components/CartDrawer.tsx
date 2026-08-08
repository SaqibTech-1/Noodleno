import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, CheckCircle2, Sparkles, Box } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onClearCart,
}) => {
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderReceiptId, setOrderReceiptId] = useState('');

  const subtotal = cartItems.reduce(
    (acc, curr) => acc + curr.item.price * curr.quantity,
    0
  );
  const tax = subtotal * 0.05; // 5% general sales tax
  const packagingFee = orderType === 'takeaway' && subtotal > 0 ? 150.00 : 0;
  const total = subtotal + tax + packagingFee;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      const receipt = 'NDN-ORD-' + Math.floor(100000 + Math.random() * 900000);
      setOrderReceiptId(receipt);
      setIsCheckingOut(false);
      setOrderConfirmed(true);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D4A017', '#E6C280', '#8B0000'],
        });
      } catch {
        // safe fallback
      }
    }, 1500);
  };

  const handleFinishOrder = () => {
    setOrderConfirmed(false);
    onClearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-[#000000]/80 backdrop-blur-sm">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-md bg-[#1E1E1E] text-[#F8F6F2] h-full flex flex-col justify-between border-l border-[#D4A017]/30 shadow-2xl relative z-10"
        >
          {/* Header */}
          <div className="p-6 bg-[#121212] border-b border-[#D4A017]/20 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-sm bg-[#D4A017]/10 border border-[#D4A017]/30 text-[#D4A017]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-playfair text-lg font-bold text-[#F8F6F2]">
                  Your Culinary Order
                </h2>
                <span className="font-inter text-[10px] uppercase tracking-wider text-[#E6C280]">
                  {cartItems.reduce((a, b) => a + b.quantity, 0)} Items Selected
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-sm hover:bg-[#2A2A2A] text-[#F8F6F2]/70 hover:text-[#D4A017] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {orderConfirmed ? (
              <div className="text-center py-12 space-y-5">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#D4A017]/20 border border-[#D4A017] flex items-center justify-center text-[#D4A017]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-[#F8F6F2]">
                  Order Placed Successfully!
                </h3>
                <p className="font-inter text-xs text-[#E6C280] max-w-xs mx-auto">
                  {orderType === 'dine-in'
                    ? 'Your items have been sent to Master Chef Chen Wei in our kitchen.'
                    : 'Your luxury Noodleno gold box is being hand-packaged.'}
                </p>
                <div className="p-4 bg-[#121212] rounded-sm border border-[#D4A017]/30 text-left font-inter text-xs space-y-2">
                  <div className="flex justify-between font-mono text-[#D4A017]">
                    <span>Receipt No:</span>
                    <span>{orderReceiptId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Order Type:</span>
                    <span className="capitalize">{orderType.replace('-', ' ')}</span>
                  </div>
                  <div className="flex justify-between font-bold pt-2 border-t border-[#D4A017]/20">
                    <span>Total Paid:</span>
                    <span className="text-[#D4A017]">Rs. {total.toFixed(0)}</span>
                  </div>
                </div>

                <button
                  onClick={handleFinishOrder}
                  className="w-full py-3.5 bg-[#D4A017] text-[#121212] font-inter font-bold text-[10px] uppercase tracking-[0.2em] rounded-sm hover:bg-[#E6C280] transition-colors cursor-pointer"
                >
                  Return to Menu
                </button>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#121212] border border-[#D4A017]/20 flex items-center justify-center text-[#D4A017]/40">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-playfair text-lg text-[#F8F6F2]">
                    Your Order is Empty
                  </h3>
                  <p className="font-poppins text-xs text-[#F8F6F2]/50">
                    Explore our signature hand-pulled noodles & dumplings.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#121212] border border-[#D4A017]/40 text-[#D4A017] hover:bg-[#D4A017] hover:text-[#121212] rounded-full text-xs font-poppins font-semibold transition-all duration-300"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                {/* Order Type Selector */}
                <div className="grid grid-cols-2 gap-2 bg-[#121212] p-1.5 rounded-xl border border-[#D4A017]/20">
                  <button
                    onClick={() => setOrderType('dine-in')}
                    className={`py-2 rounded-lg font-poppins text-xs font-semibold transition-all ${
                      orderType === 'dine-in'
                        ? 'bg-[#D4A017] text-[#121212] shadow'
                        : 'text-[#F8F6F2]/70 hover:text-white'
                    }`}
                  >
                    Dine-In Pre-Order
                  </button>
                  <button
                    onClick={() => setOrderType('takeaway')}
                    className={`py-2 rounded-lg font-poppins text-xs font-semibold transition-all flex items-center justify-center space-x-1 ${
                      orderType === 'takeaway'
                        ? 'bg-[#D4A017] text-[#121212] shadow'
                        : 'text-[#F8F6F2]/70 hover:text-white'
                    }`}
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>Luxury Delivery Box</span>
                  </button>
                </div>

                {/* Items List */}
                <div className="space-y-3 pt-2">
                  {cartItems.map((cartItem, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#121212] rounded-xl border border-[#D4A017]/20 flex items-center space-x-3"
                    >
                      <img
                        src={cartItem.item.image}
                        alt={cartItem.item.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0 border border-[#D4A017]/20"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-playfair text-sm font-bold text-[#F8F6F2] truncate">
                          {cartItem.item.name}
                        </div>
                        {cartItem.noodleType && (
                          <div className="font-poppins text-[10px] text-[#E6C280]">
                            Noodle: {cartItem.noodleType}
                          </div>
                        )}
                        <div className="font-poppins text-xs font-semibold text-[#D4A017] mt-1">
                           Rs. {(cartItem.item.price * cartItem.quantity).toFixed(0)}
                        </div>
                      </div>

                      {/* Quantity buttons */}
                      <div className="flex flex-col items-end space-y-1">
                        <div className="flex items-center bg-[#1E1E1E] border border-[#D4A017]/30 rounded-md px-1 py-0.5">
                          <button
                            onClick={() => onUpdateQuantity(idx, cartItem.quantity - 1)}
                            className="p-1 text-[#F8F6F2]/60 hover:text-[#D4A017]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-[#F8F6F2]">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(idx, cartItem.quantity + 1)}
                            className="p-1 text-[#F8F6F2]/60 hover:text-[#D4A017]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => onUpdateQuantity(idx, 0)}
                          className="text-[10px] text-red-400 hover:text-red-300 flex items-center space-x-0.5"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Footer Totals & Checkout */}
          {cartItems.length > 0 && !orderConfirmed && (
            <div className="p-6 bg-[#121212] border-t border-[#D4A017]/20 space-y-3">
              <div className="space-y-1.5 font-poppins text-xs">
                <div className="flex justify-between text-[#F8F6F2]/70">
                  <span>Subtotal</span>
                   <span>Rs. {subtotal.toFixed(0)}</span>
                </div>
                {orderType === 'takeaway' && (
                  <div className="flex justify-between text-[#F8F6F2]/70">
                    <span>Luxury Gold Box & Thermal Seal</span>
                    <span>Rs. {packagingFee.toFixed(0)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#F8F6F2]/70">
                   <span>Est. Sales Tax (5%)</span>
                   <span>Rs. {tax.toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-base font-bold font-playfair text-[#D4A017] pt-2 border-t border-[#D4A017]/20">
                  <span>Total Amount</span>
                   <span>Rs. {total.toFixed(0)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full py-3.5 bg-gradient-to-r from-[#D4A017] via-[#E6C280] to-[#D4A017] text-[#121212] font-poppins font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg hover:shadow-[#D4A017]/30 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                {isCheckingOut ? (
                  <span>Sending to Kitchen...</span>
                ) : (
                  <>
                     <span>Place Order • Rs. {total.toFixed(0)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
