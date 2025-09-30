"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Download } from "lucide-react";
import { Input } from "../ui/input";

const allTrucks = [
  {
    id: "442034390071",
    name:"CEDARVIEW",
    provider: "Generic SIP",
    channels: "100/100",
    TrunkType: "VOIP",
    protocol: "SIP",
  },
  {
     id: "442034390071",
    name:"DDlog",
    provider: "Generic SIP",
    channels: "100/100",
    TrunkType: "VOIP",
    protocol: "SIP",
  },
  {
   id: "442034390071",
    name:"LinkorgContactCenterTrunck",
    provider: "Generic SIP",
    channels: "100/100",
    TrunkType: "VOIP",
    protocol: "SIP",
  },
  {
     id: "442034390071",
    name:"LinkorgVoipMa",
    provider: "Generic SIP",
    channels: "100/100",
    TrunkType: "VOIP",
    protocol: "SIP",
  },
  {
     id: "442034390071",
    name:"LinkorgVoipPr",
    provider: "Generic SIP",
    channels: "100/100",
    TrunkType: "VOIP",
    protocol: "SIP",
  },
  {
      id: "442034390071",
    name:"LinkorgVoipR",
    provider: "Generic SIP",
    channels: "100/100",
    TrunkType: "VOIP",
    protocol: "SIP",
  },
  {
     id: "442034390071",
    name:"LinkorgVoipVoB",
    provider: "Generic SIP",
    channels: "100/100",
    TrunkType: "VOIP",
    protocol: "SIP",
  },
  {
    id: "442034390071",
    name:"LinkorgVoipVoB2",
    provider: "Generic SIP",
    channels: "100/100",
    TrunkType: "VOIP",
    protocol: "SIP",
  },
  {
      id: "442034390071",
    name:"Multiskill",
    provider: "Generic SIP",
    channels: "100/100",
    TrunkType: "VOIP",
    protocol: "SIP",
  },
  {
   id: "442034390071",
    name:"OrientalEneergy",
    provider: "Generic SIP",
    channels: "100/100",
    TrunkType: "VOIP",
    protocol: "SIP",
  },
];

export const TrunkTable: React.FC = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const filtered = allTrucks.filter((row) =>
    row.id.toLowerCase().includes(query.toLowerCase())
  );

  const paginated = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const downloadCSV = () => {
    const headers = Object.keys(allTrucks[0]).join(",");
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
          placeholder="Search Trunks ..."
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
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Provider</th>
            <th className="px-4 py-3">Channels</th>
            <th className="px-4 py-3">Trunk Type</th>
            <th className="px-4 py-3">Protocol</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((row, index) => (
            <tr
              key={index}
              className="border-b hover:bg-gray-50 transition duration-150"
            >
              <td className="px-4 py-3 font-medium">{row.name}</td>
              <td className="px-4 py-3">{row.provider}</td>
              <td className="px-4 py-3">{row.channels}</td>
              <td className="px-4 py-3">{row.TrunkType}</td>
              <td className="px-4 py-3">{row.protocol}</td>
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
