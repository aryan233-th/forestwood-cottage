import React, { useState, useEffect } from 'react';
import { Gift, Check, X, Plus, Trash2, Lock, LogOut } from 'lucide-react';

const ForestwoodVoucher = () => {
  const [vouchers, setVouchers] = useState({});
  const [voucherCode, setVoucherCode] = useState('');
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [newVoucher, setNewVoucher] = useState({ code: '', value: '', description: '' });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const ADMIN_PASSWORD = 'forestwood2024';

  useEffect(() => {
    const stored = localStorage.getItem('forestwood_vouchers');
    if (stored) {
      setVouchers(JSON.parse(stored));
    } else {
      const initial = {
        'WELCOME2024': { value: '$100', description: 'Welcome Gift', redeemed: false },
        'LUXURY500': { value: '$500', description: 'Luxury Stay Package', redeemed: false }
      };
      setVouchers(initial);
      localStorage.setItem('forestwood_vouchers', JSON.stringify(initial));
    }
  }, []);

  const saveVouchers = (newVouchers) => {
    setVouchers(newVouchers);
    localStorage.setItem('forestwood_vouchers', JSON.stringify(newVouchers));
  };

  const handleRedeem = (e) => {
    e.preventDefault();
    const code = voucherCode.toUpperCase().trim();
    
    if (!code) {
      setMessage({ text: 'Please enter a voucher code', type: 'error' });
      return;
    }

    if (!vouchers[code]) {
      setMessage({ text: 'Invalid voucher code', type: 'error' });
      return;
    }

    if (vouchers[code].redeemed) {
      setMessage({ text: 'This voucher has already been redeemed', type: 'error' });
      return;
    }

    const updated = {
      ...vouchers,
      [code]: { ...vouchers[code], redeemed: true, redeemedAt: new Date().toISOString() }
    };
    saveVouchers(updated);
    setMessage({ 
      text: `Voucher redeemed successfully! ${vouchers[code].value} credited to your account.`, 
      type: 'success' 
    });
    setVoucherCode('');
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setShowPasswordModal(false);
      setShowAdmin(true);
      setPassword('');
      setMessage({ text: 'Admin access granted', type: 'success' });
    } else {
      setMessage({ text: 'Incorrect password', type: 'error' });
    }
  };

  const handleCreateVoucher = (e) => {
    e.preventDefault();
    const code = newVoucher.code.toUpperCase().trim();
    
    if (!code || !newVoucher.value || !newVoucher.description) {
      setMessage({ text: 'All fields are required', type: 'error' });
      return;
    }

    if (vouchers[code]) {
      setMessage({ text: 'Voucher code already exists', type: 'error' });
      return;
    }

    const updated = {
      ...vouchers,
      [code]: { value: newVoucher.value, description: newVoucher.description, redeemed: false }
    };
    saveVouchers(updated);
    setNewVoucher({ code: '', value: '', description: '' });
    setMessage({ text: 'Voucher created successfully', type: 'success' });
  };

  const handleDeleteVoucher = (code) => {
    const updated = { ...vouchers };
    delete updated[code];
    saveVouchers(updated);
    setMessage({ text: 'Voucher deleted', type: 'success' });
  };

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => setMessage({ text: '', type: '' }), 4000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50 to-stone-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-stone-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center shadow-md">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-serif text-stone-800 tracking-tight">Forestwood Cottage</h1>
              <p className="text-xs text-stone-500 tracking-wide">LUXURY RETREAT</p>
            </div>
          </div>
          
          {!isAuthenticated ? (
            <button
              onClick={() => setShowPasswordModal(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-stone-600 hover:text-amber-700 transition-all duration-300 border border-stone-300 rounded-lg hover:border-amber-600 hover:shadow-md"
            >
              <Lock className="w-4 h-4" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          ) : (
            <button
              onClick={() => {
                setIsAuthenticated(false);
                setShowAdmin(false);
                setMessage({ text: 'Logged out', type: 'success' });
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm text-stone-600 hover:text-amber-700 transition-all duration-300"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          )}
        </div>
      </header>

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-serif text-stone-800">Admin Access</h3>
              <button
                onClick={() => {
                  setShowPasswordModal(false);
                  setPassword('');
                }}
                className="text-stone-400 hover:text-stone-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin(e)}
                placeholder="Enter password"
                className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent mb-4 transition-all"
                autoFocus
              />
              <button
                onClick={handleAdminLogin}
                className="w-full bg-gradient-to-r from-amber-600 to-amber-700 text-white py-3 rounded-lg font-medium hover:from-amber-700 hover:to-amber-800 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Message Banner */}
      {message.text && (
        <div className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg animate-in slide-in-from-top duration-300 ${
          message.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
        }`}>
          <div className="flex items-center gap-2">
            {message.type === 'success' ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
            <span>{message.text}</span>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!showAdmin ? (
          /* Voucher Redemption Section */
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom duration-700">
              <h2 className="text-4xl sm:text-5xl font-serif text-stone-800 mb-4">Redeem Your Voucher</h2>
              <p className="text-stone-600 text-lg">Enter your exclusive voucher code below to unlock your luxury experience</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 border border-stone-200 animate-in fade-in slide-in-from-bottom duration-700 delay-150">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2 tracking-wide">
                    VOUCHER CODE
                  </label>
                  <input
                    type="text"
                    value={voucherCode}
                    onChange={(e) => setVoucherCode(e.target.value.toUpperCase())}
                    onKeyPress={(e) => e.key === 'Enter' && handleRedeem(e)}
                    placeholder="ENTER-CODE-HERE"
                    className="w-full px-6 py-4 border-2 border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-lg tracking-wider transition-all duration-300 uppercase placeholder:normal-case"
                  />
                </div>
                <button
                  onClick={handleRedeem}
                  className="w-full bg-gradient-to-r from-amber-600 to-amber-700 text-white py-4 rounded-xl font-medium text-lg hover:from-amber-700 hover:to-amber-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Redeem Voucher
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-stone-200">
                <p className="text-sm text-stone-500 text-center">
                  Vouchers are single-use only. Once redeemed, the code cannot be used again.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Admin Panel */
          <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom duration-500">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-serif text-stone-800 mb-2">Admin Panel</h2>
              <p className="text-stone-600">Manage voucher codes</p>
            </div>

            {/* Create Voucher */}
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-stone-200">
              <h3 className="text-2xl font-serif text-stone-800 mb-6 flex items-center gap-2">
                <Plus className="w-6 h-6 text-amber-600" />
                Create New Voucher
              </h3>
              <div className="space-y-4">
                <div className="grid sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    value={newVoucher.code}
                    onChange={(e) => setNewVoucher({ ...newVoucher, code: e.target.value.toUpperCase() })}
                    placeholder="CODE"
                    className="px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 uppercase tracking-wide"
                  />
                  <input
                    type="text"
                    value={newVoucher.value}
                    onChange={(e) => setNewVoucher({ ...newVoucher, value: e.target.value })}
                    placeholder="Value (e.g., $100)"
                    className="px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <input
                    type="text"
                    value={newVoucher.description}
                    onChange={(e) => setNewVoucher({ ...newVoucher, description: e.target.value })}
                    placeholder="Description"
                    className="px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <button
                  onClick={handleCreateVoucher}
                  className="w-full bg-gradient-to-r from-amber-600 to-amber-700 text-white py-3 rounded-lg font-medium hover:from-amber-700 hover:to-amber-800 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Create Voucher
                </button>
              </div>
            </div>

            {/* Voucher List */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-stone-200">
              <h3 className="text-2xl font-serif text-stone-800 mb-6">All Vouchers</h3>
              <div className="space-y-3">
                {Object.entries(vouchers).map(([code, data]) => (
                  <div
                    key={code}
                    className="flex items-center justify-between p-4 border border-stone-200 rounded-lg hover:border-amber-300 transition-all duration-300"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-semibold text-stone-800">{code}</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          data.redeemed ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {data.redeemed ? 'Redeemed' : 'Active'}
                        </span>
                      </div>
                      <div className="text-sm text-stone-600 mt-1">{data.description} • {data.value}</div>
                      {data.redeemedAt && (
                        <div className="text-xs text-stone-400 mt-1">
                          Redeemed: {new Date(data.redeemedAt).toLocaleString()}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => handleDeleteVoucher(code)}
                      className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                {Object.keys(vouchers).length === 0 && (
                  <p className="text-center text-stone-500 py-8">No vouchers created yet</p>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-stone-800 text-stone-300 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">© 2024 Forestwood Cottage. All rights reserved.</p>
          <p className="text-xs text-stone-400 mt-2">A sanctuary of luxury in nature</p>
        </div>
      </footer>
    </div>
  );
};

export default ForestwoodVoucher;
