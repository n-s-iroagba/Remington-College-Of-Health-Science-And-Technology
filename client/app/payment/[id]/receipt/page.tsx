'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import { API } from '../../../../config/api';
import { ROUTES } from '../../../../config/routes';
import { apiClient } from '../../../../lib/api-client';

export default function PaymentReceipt() {
  const params = useParams();
  const router = useRouter();
  const receiptId = params.id as string;

  const { data: receipt, isLoading, isError } = useQuery({
    queryKey: ['receipt', receiptId],
    queryFn: async () => {
      // In a real implementation this would fetch from the endpoint, which might generate or return a receipt DTO.
      // E.g., API.DOCUMENTS.RECEIPT(receiptId) (This may map to a different actual endpoint on the backend like applications/:id/receipt or payments/:id/receipt)
      const res = await apiClient.get(API.DOCUMENTS.RECEIPT(receiptId));
      return res.data;
    },
    retry: 1
  });

  // Mock data for UI fidelity if backend doesn't exist yet or errors out
  const displayData = receipt || {
    candidateName: "John Doe",
    candidateId: "RC-9921",
    email: "j.smith@example.com",
    receiptNumber: `RCPT-${receiptId.substring(0, 8).toUpperCase()}`,
    paymentDate: new Date().toLocaleDateString(),
    itemTitle: "Remington College Application Fee",
    itemDesc: "2024/2025 Academic Session",
    amount: "₦ 6,000.00",
    charge: "₦ 150.00",
    total: "₦ 6,150.00"
  };

  return (
    <div className="font-sans text-base bg-[#0b1326] text-[#dae2fd] overflow-x-hidden min-h-screen flex flex-col justify-between py-12 px-4 md:px-8 selection:bg-primary-hover selection:text-white">
      
      <div className="max-w-2xl w-full mx-auto space-y-6">
        
        {/* Back Navigation & Actions */}
        <div className="print:hidden flex justify-between items-center px-2">
          <button onClick={() => router.push(ROUTES.DASHBOARD.APPLICANT)} className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors duration-200">
            <span className="material-symbols-outlined">arrow_back</span>
            <span className="text-sm font-medium">Back to Dashboard</span>
          </button>
          <button onClick={() => window.print()} className="bg-primary text-white font-bold px-5 py-2.5 rounded-lg flex items-center gap-2 hover:brightness-110 transition-all duration-200 active:scale-95 shadow-lg shadow-black/30">
            <span className="material-symbols-outlined">print</span>
            <span className="text-sm">Print Receipt</span>
          </button>
        </div>

        {/* Receipt Card */}
        <div className="bg-[#171f33]/85 backdrop-blur-md border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden print:bg-white print:border-none print:shadow-none print:text-[#0f172a]">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-white/10 print:border-[#e2e8f0]">
            <div className="space-y-1">
              <h1 className="text-3xl font-extrabold tracking-tight text-white print:text-[#0f172a]">
                REMINGTON COLLEGE
              </h1>
              <p className="text-text-secondary text-sm print:text-[#475569]">School of Health Sciences and Technology</p>
              <p className="text-xs text-text-secondary/80 print:text-[#475569]">info@remington.edu.ng • +234 (0) 800-REMINGTON</p>
            </div>
            {/* Paid stamp */}
            <div className="px-6 py-2 rounded font-mono font-extrabold text-xl tracking-widest uppercase border-4 border-dashed border-success text-success print:border-[#10b981] print:text-[#10b981]" style={{ transform: 'rotate(-12deg)' }}>
              SUCCESSFUL
            </div>
          </div>

          {isLoading ? (
            <div className="py-12 flex justify-center text-primary">
              <span className="material-symbols-outlined animate-spin text-4xl">progress_activity</span>
            </div>
          ) : (
            <>
              {/* Receipt Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-b border-white/10 print:border-[#e2e8f0]">
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider block print:text-[#475569]">Candidate Name</span>
                    <span className="text-white font-semibold text-lg print:text-[#0f172a]">{displayData.candidateName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider block print:text-[#475569]">Candidate ID</span>
                    <span className="text-white font-mono font-semibold print:text-[#0f172a]">{displayData.candidateId}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider block print:text-[#475569]">Email Address</span>
                    <span className="text-white print:text-[#0f172a]">{displayData.email}</span>
                  </div>
                </div>
                <div className="space-y-4 md:text-right">
                  <div>
                    <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider block print:text-[#475569]">Receipt Number</span>
                    <span className="text-white font-mono font-semibold print:text-[#0f172a]">{displayData.receiptNumber}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider block print:text-[#475569]">Payment Date</span>
                    <span className="text-white print:text-[#0f172a]">{displayData.paymentDate}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider block print:text-[#475569]">Payment Method</span>
                    <span className="text-white print:text-[#0f172a]">Paystack Card/Bank</span>
                  </div>
                </div>
              </div>

              {/* Details Table */}
              <div className="py-8">
                <h3 className="text-lg font-bold text-white mb-4 print:text-[#0f172a]">Payment Details</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-xs text-text-secondary uppercase tracking-wider print:border-[#e2e8f0] print:text-[#475569]">
                        <th className="pb-3 font-semibold">Item Description</th>
                        <th className="pb-3 text-right font-semibold">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 print:divide-[#e2e8f0]">
                      <tr className="text-sm">
                        <td className="py-4">
                          <div className="text-white font-medium print:text-[#0f172a]">{displayData.itemTitle}</div>
                          <div className="text-xs text-text-secondary print:text-[#475569]">{displayData.itemDesc}</div>
                        </td>
                        <td className="py-4 text-right font-semibold text-white print:text-[#0f172a]">{displayData.amount}</td>
                      </tr>
                      <tr className="text-sm">
                        <td className="py-4">
                          <div className="text-white font-medium print:text-[#0f172a]">Gateway Service Fee</div>
                          <div className="text-xs text-text-secondary print:text-[#475569]">Paystack payment processing surcharge</div>
                        </td>
                        <td className="py-4 text-right font-semibold text-white print:text-[#0f172a]">{displayData.charge}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Total Section */}
              <div className="flex justify-between items-center pt-6 border-t border-white/10 print:border-[#e2e8f0]">
                <div className="text-text-secondary font-bold text-base print:text-[#475569]">Total Amount Paid</div>
                <div className="text-2xl font-black text-primary">{displayData.total}</div>
              </div>

              {/* Footer Note */}
              <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-text-secondary leading-relaxed print:border-[#e2e8f0] print:text-[#475569]">
                <p>This is a digitally generated payment confirmation receipt from Remington College Admissions Portal.</p>
                <p className="mt-1">For any reconciliation issues, please contact support@remington.edu.ng referencing the transaction ID above.</p>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
