"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Download } from "lucide-react";
import { Input } from "../ui/input";

const allDids = [
  {
    did: "442034390071",
    provider: "Generic SIP",
    trunk: "LinkorgVoipMa",
    destination: "Extension - LinkorgVoip GAV IT Office (1001)",
    status: "Active",
  },
  {
    did: "442034390072",
    provider: "Generic SIP",
    trunk: "LinkorgVoipMa",
    destination: "Extension - LinkorgVoip JG2Master (1002)",
    status: "Active",
  },
  {
    did: "442034390073",
    provider: "Generic SIP",
    trunk: "LinkorgVoipMa",
    destination: "Extension - LinkorgVoip Admin (1003)",
    status: "Active",
  },
  {
    did: "442034390074",
    provider: "Generic SIP",
    trunk: "LinkorgVoipMa",
    destination: "Extension - LinkorgVoip Chief Engr (1004)",
    status: "Active",
  },
  {
    did: "442034390075",
    provider: "Generic SIP",
    trunk: "LinkorgVoipMa",
    destination: "Extension - LinkorgVoip Chief Client Office (1005)",
    status: "Active",
  },
  {
    did: "442034390076",
    provider: "Generic SIP",
    trunk: "LinkorgVoipMa",
    destination: "External Number - 07599980",
    status: "Active",
  },
  {
    did: "442034390077",
    provider: "Generic SIP",
    trunk: "LinkorgVoipMa",
    destination: "Extension - LinkorgVoip Client1 (1007)",
    status: "Active",
  },
  {
    did: '442034390078',
    provider: "Generic SIP",
    trunk: "LinkorgVoipMa",
    destination: "Extension - LinkorgVoip Client2 (1008)",
    status: "Active",
  },
  {
    did: "442034390079",
    provider: "Generic SIP",
    trunk: "LinkorgVoipMa",
    destination: "Extension - LinkorgVoip Client3 (1009)",
    status: "Active",
  },
  {
    did: "442034390080",
    provider: "Generic SIP",
    trunk: "LinkorgVoipMa",
    destination: "Extension - LinkorgVoip Client4 (1010)",
    status: "Active",
  },
];

export const DIDTable: React.FC = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const filtered = allDids.filter((row) =>
    row.did.toLowerCase().includes(query.toLowerCase())
  );

  const paginated = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const downloadCSV = () => {
    const headers = Object.keys(allDids[0]).join(",");
    const rows = filtered.map((r) =>
      Object.values(r)
        .map((v) => `"${v}"`)
        .join(",")
    );
    const csv = [headers, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "did-routes.csv";
    link.click();
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-4 overflow-x-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-3">
        <Input
          placeholder="Search DID..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full md:w-64"
        />
        <Button variant="outline" onClick={downloadCSV} className="flex gap-2">
          <Download className="w-4 h-4" /> Download CSV
        </Button>
      </div>

      <table className="min-w-full text-sm text-left text-gray-700">
        <thead className="bg-[#010156] text-white">
          <tr>
            <th className="px-4 py-3">DID/Channel</th>
            <th className="px-4 py-3">Provider</th>
            <th className="px-4 py-3">Trunk</th>
            <th className="px-4 py-3">Destination</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((row, index) => (
            <tr
              key={index}
              className="border-b hover:bg-gray-50 transition duration-150"
            >
              <td className="px-4 py-3 font-medium">{row.did}</td>
              <td className="px-4 py-3">{row.provider}</td>
              <td className="px-4 py-3">{row.trunk}</td>
              <td className="px-4 py-3">{row.destination}</td>
              <td className="px-4 py-3 text-green-600 font-semibold">
                {row.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-between pt-4 text-sm text-gray-500">
        <span>
          Page {page} of {totalPages}
        </span>
        <div className="space-x-2">
          <Button
            size="sm"
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};
