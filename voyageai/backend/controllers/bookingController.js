import { useState } from "react";
import { FiX, FiLock, FiCheck, FiCreditCard, FiSmartphone, FiGlobe, FiClock } from "react-icons/fi";

const FakePaymentModal = ({ isOpen, onClose, amount, tourTitle, onSuccess }) => {
  const [method, setMethod] = useState("upi");
  const [upiId, setUpiId] = useState("traveler@okicici");
  const [cardNumber, setCardNumber] = useState("4532 •••• •••• 8842");
  const [cardExpiry, setCardExpiry] = useState("09/29");
  const [cardCvv, setCardCvv] = useState("742");
  const [bank, setBank] = useState("HDFC Bank");
  const [step, setStep] = useState("select"); // "select" | "processing" | "done"
  const [txnId, setTxnId] = useState("");

  if (!isOpen) return null;

  const handlePayNow = (e) => {
    e.preventDefault();
    setStep("processing");
    const generatedTxn = `PAY${Date.now().toString().slice(-8)}`;
    setTxnId(generatedTxn);

    setTimeout(() => {
      setStep("done");
      setTimeout(() => {
        const label =
          method === "upi"
            ? `UPI (${upiId}) • Txn ${generatedTxn}`
            : method === "card"
            ? `Card • Txn ${generatedTxn}`
            : method === "netbanking"
            ? `${bank} NetBanking • Txn ${generatedTxn}`
            : "Pay on Arrival";

        onSuccess({
          paymentStatus: method === "pay_later" ? "pending" : "paid",
          paymentMethod: label,
          transactionId: generatedTxn,
        });
      }, 900);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-ink/10 w-full max-w-md overflow-hidden">
        {/* Top Gateway Header */}
        <div
          style={{ background: "linear-gradient(135deg, #0d4041 0%, #0f7674 100%)" }}
          className="p-5 text-white flex items-center justify-between"
        >
          <div>
            <p className="text-[11px] uppercase tracking-wider text-white/75 font-bold flex items-center gap-1">
              <FiLock size={11} /> VoyagePay Secure Checkout
            </p>
            <h3 className="font-display font-bold text-lg mt-0.5 truncate max-w-[270px]">
              {tourTitle}
            </h3>
          </div>
          {step === "select" && (
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
            >
              <FiX size={16} />
            </button>
          )}
        </div>

        {/* Amount Banner */}
        <div className="bg-sand-50 px-5 py-3 border-b border-ink/10 flex items-center justify-between">
          <span className="text-xs font-semibold text-ink/60">Total Payable Amount</span>
          <span className="font-display font-bold text-xl text-ocean-700">
            ₹{Number(amount || 0).toLocaleString("en-IN")}
          </span>
        </div>

        {step === "processing" && (
          <div className="p-10 text-center space-y-3">
            <div className="w-12 h-12 rounded-full border-4 border-coral-500 border-t-transparent animate-spin mx-auto" />
            <p className="font-display font-bold text-lg text-ink">
              {method === "pay_later" ? "Reserving Your Seats..." : "Verifying Payment with Bank..."}
            </p>
            <p className="text-xs text-ink/55">Please do not close or refresh this window.</p>
          </div>
        )}

        {step === "done" && (
          <div className="p-10 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <FiCheck size={28} />
            </div>
            <p className="font-display font-bold text-xl text-ink">
              {method === "pay_later" ? "Reservation Confirmed!" : "Payment Successful!"}
            </p>
            <p className="text-xs font-mono text-ink/60">Reference ID: {txnId}</p>
          </div>
        )}

        {step === "select" && (
          <form onSubmit={handlePayNow} className="p-5 space-y-4">
            {/* Payment Method Tabs */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: "upi", label: "UPI", icon: FiSmartphone },
                { id: "card", label: "Card", icon: FiCreditCard },
                { id: "netbanking", label: "Bank", icon: FiGlobe },
                { id: "pay_later", label: "Later", icon: FiClock },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                    method === m.id
                      ? "border-coral-500 bg-coral-50 text-coral-700 font-bold"
                      : "border-ink/10 text-ink/65 hover:border-ink/25"
                  }`}
                >
                  <m.icon size={16} />
                  <span className="text-[11px]">{m.label}</span>
                </button>
              ))}
            </div>

            {method === "upi" && (
              <div className="p-4 rounded-2xl bg-sand-50 border border-ink/10 space-y-3">
                <div className="flex items-center gap-3">
                  {/* Clean Vector QR Preview */}
                  <svg viewBox="0 0 80 80" className="w-16 h-16 bg-white p-1.5 rounded-xl border border-ink/10 shrink-0">
                    <rect x="6" y="6" width="22" height="22" fill="none" stroke="#0f172a" strokeWidth="4" />
                    <rect x="12" y="12" width="10" height="10" fill="#0f172a" />
                    <rect x="52" y="6" width="22" height="22" fill="none" stroke="#0f172a" strokeWidth="4" />
                    <rect x="58" y="12" width="10" height="10" fill="#0f172a" />
                    <rect x="6" y="52" width="22" height="22" fill="none" stroke="#0f172a" strokeWidth="4" />
                    <rect x="12" y="58" width="10" height="10" fill="#0f172a" />
                    <rect x="36" y="12" width="8" height="8" fill="#0f172a" />
                    <rect x="36" y="34" width="10" height="10" fill="#fa4a17" />
                    <rect x="52" y="38" width="8" height="8" fill="#0f172a" />
                    <rect x="38" y="54" width="14" height="8" fill="#0f172a" />
                    <rect x="58" y="56" width="12" height="12" fill="#0f172a" />
                  </svg>
                  <div className="text-xs">
                    <p className="font-bold text-ink">Instant UPI Payment</p>
                    <p className="text-ink/55 mt-0.5">
                      Scan QR or enter any UPI ID (GPay, PhonePe, Paytm, BHIM)
                    </p>
                  </div>
                </div>
                <div>
                  <label className="label text-xs">Enter UPI ID</label>
                  <input
                    type="text"
                    required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okicici"
                    className="input-field text-sm"
                  />
                </div>
              </div>
            )}

            {method === "card" && (
              <div className="p-4 rounded-2xl bg-sand-50 border border-ink/10 space-y-3">
                <div>
                  <label className="label text-xs">Card Number</label>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="input-field text-sm font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label text-xs">Expiry</label>
                    <input
                      type="text"
                      required
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="input-field text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="label text-xs">CVV</label>
                    <input
                      type="password"
                      required
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="input-field text-sm font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {method === "netbanking" && (
              <div className="p-4 rounded-2xl bg-sand-50 border border-ink/10 space-y-2">
                <label className="label text-xs">Select Popular Indian Bank</label>
                <select
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                  className="input-field text-sm"
                >
                  <option>HDFC Bank</option>
                  <option>State Bank of India (SBI)</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                  <option>Kotak Mahindra Bank</option>
                  <option>Punjab National Bank</option>
                </select>
              </div>
            )}

            {method === "pay_later" && (
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900">
                Reserve your tour seats now with <strong>₹0 upfront</strong>. Your booking will be marked{" "}
                <strong>Pending Payment</strong> until settled before departure.
              </div>
            )}

            <button type="submit" className="btn-primary w-full py-3">
              {method === "pay_later"
                ? "Reserve Now (Pay Later)"
                : `Pay ₹${Number(amount || 0).toLocaleString("en-IN")} Securely`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default FakePaymentModal;
