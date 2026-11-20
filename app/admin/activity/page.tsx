import React from 'react';
import { getActivityLogs } from '@/lib/db';
import { formatDate } from '@/lib/utils';
import { History, ShieldCheck, User } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AdminActivityPage() {
  const logs = getActivityLogs(100);

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-1">
          Compliance & Security
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          System Activity Log & Audit Trail
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Immutable audit record of all branding adjustments, product additions, RFQ receptions, and configuration edits.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Entity</th>
                <th className="py-3 px-4">Details</th>
                <th className="py-3 px-4">User</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => (
                <tr key={log.id} className="hover:hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono text-slate-500 text-[11px]">
                    {formatDate(log.timestamp)}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-mono text-[#FA8D00] font-bold bg-orange-50 px-2 py-0.5 rounded border border-orange-200 text-[10px]">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-700 font-medium">
                    {log.entity}
                  </td>
                  <td className="py-3 px-4 text-slate-800">
                    {log.details}
                  </td>
                  <td className="py-3 px-4 text-slate-500">
                    {log.user}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

