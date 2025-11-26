"use client";

import { useState } from "react";

export default function ReservationPage() {
  const [date, setDate] = useState("");
  const [timeslot, setTimeslot] = useState("");
  const [court, setCourt] = useState("");
  const [message, setMessage] = useState("");
  const [showPayment, setShowPayment] = useState(false); // <- PAYMENT MODAL
  const [isPaying, setIsPaying] = useState(false);

  const handleSubmit = () => {
    if (!date || !timeslot || !court) {
      setMessage("Please complete all fields before confirming.");
      return;
    }

    // buka modal pembayaran
    setShowPayment(true);
  };

  // PAYMENT BUTTON
  const handlePayment = async () => {
    setIsPaying(true);

    // SIMULASI pembayarn berhasil (2 detik)
    setTimeout(async () => {
      setIsPaying(false);
      setShowPayment(false);

      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, timeslot, court }),
      });

      if (res.ok) {
        setMessage("Payment Successful! Reservation recorded.");
        setDate("");
        setTimeslot("");
        setCourt("");
      } else {
        setMessage("Payment succeeded but reservation failed.");
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[380px]">
        <h1 className="text-2xl font-bold text-center mb-6">
          Badminton Reservation
        </h1>

        {/* FORM */}
        <label className="font-semibold">Select Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-2 mt-1 mb-4 border rounded-md"
        />

        <label className="font-semibold">Select Timeslot</label>
        <select
          value={timeslot}
          onChange={(e) => setTimeslot(e.target.value)}
          className="w-full p-2 mt-1 mb-4 border rounded-md"
        >
          <option value="">-- Select Timeslot --</option>
          <option>08:00 - 09:00</option>
          <option>09:00 - 10:00</option>
          <option>10:00 - 11:00</option>
          <option>11:00 - 12:00</option>
          <option>13:00 - 14:00</option>
          <option>14:00 - 15:00</option>
          <option>15:00 - 16:00</option>
        </select>

        <label className="font-semibold">Select Court</label>
        <select
          value={court}
          onChange={(e) => setCourt(e.target.value)}
          className="w-full p-2 mt-1 mb-4 border rounded-md"
        >
          <option value="">-- Select Court --</option>
          <option>Court A</option>
          <option>Court B</option>
          <option>Court C</option>
        </select>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition"
        >
          Confirm Reservation
        </button>
         

        {message && (
          <p className="text-center mt-4 text-sm text-green-600">{message}</p>
        )}
      </div>

      {/* PAYMENT MODAL */}
      {showPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-[320px] shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-center">Payment</h2>
            <p className="text-center mb-4">Amount: <b>Rp 50.000</b></p>

            <button
              onClick={handlePayment}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-md"
            >
              {isPaying ? "Processing..." : "Pay Now"}
            </button>
             <button
  onClick={() => window.print()}
  className="no-print w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-md mt-4"
>
  Download as PDF
</button>

            <button
              onClick={() => setShowPayment(false)}
              className="w-full mt-3 bg-gray-300 py-2 rounded-md"
            >
              Cancel
            </button>

          </div>
        

        </div>
      )}
      
    </div>
    
  );
}
